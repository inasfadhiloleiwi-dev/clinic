/**
 * Backups of all clinic data, kept in "Medical Data Management/Backups" on the
 * clinic's Google Drive. Every backup is a new file; the app never edits or
 * deletes a backup, and Drive marks each one read-only.
 */
import { loadRecords, saveRecords, type SavedRecord } from '../lib/patients'
import { loadTreatments, saveTreatments, type SavedTreatment } from '../lib/treatments'
import { loadDeletions, saveDeletions, type DeletionMap } from '../lib/deletions'
import { getCurrentUser } from '../lib/auth'
import {
  createLockedFile,
  ensureDriveSubfolder,
  listJsonFilesInFolder,
  readJsonFileById,
  type DriveFileInfo,
} from './googleDriveService'
import { DATA_PULLED_EVENT, syncWithDrive } from './dataSyncCoordinator'

export const BACKUP_FOLDER_NAME = 'Backups'
const LAST_AUTO_KEY = 'clinic_last_auto_backup_day'

export type BackupKind = 'manual' | 'daily' | 'before-restore'

export type BackupFile = {
  app: 'dr-inas-clinic'
  version: 1
  kind: BackupKind
  createdAt: string
  createdBy: string
  patients: SavedRecord[]
  treatments: SavedTreatment[]
  deleted: DeletionMap
}

export type BackupInfo = DriveFileInfo & { kind: BackupKind | 'other'; patients?: number }

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function localDay(d = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function fileName(kind: BackupKind, d = new Date()): string {
  return `backup_${localDay(d)}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}_${kind}.json.gz`
}

export function backupKindOf(name: string): BackupInfo['kind'] {
  const base = name.replace(/\.gz$/, '')
  if (base.endsWith('_manual.json')) return 'manual'
  if (base.endsWith('_daily.json')) return 'daily'
  if (base.endsWith('_before-restore.json')) return 'before-restore'
  return 'other'
}

/** Fingerprint of the data, to skip a daily backup when nothing changed. */
async function dataHash(data: BackupFile): Promise<string> {
  const text = JSON.stringify([data.patients, data.treatments, data.deleted])
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Backups are gzip-compressed JSON (about a tenth of the size). */
async function gzipJson(data: unknown): Promise<Blob> {
  const stream = new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'))
  return new Blob([await new Response(stream).arrayBuffer()], { type: 'application/gzip' })
}

async function writeBackup(folderId: string, kind: BackupKind, data: BackupFile): Promise<DriveFileInfo> {
  return createLockedFile(folderId, fileName(kind), await gzipJson(data), { hash: await dataHash(data) })
}

async function snapshot(kind: BackupKind): Promise<BackupFile> {
  return {
    app: 'dr-inas-clinic',
    version: 1,
    kind,
    createdAt: new Date().toISOString(),
    createdBy: getCurrentUser()?.email ?? '',
    patients: await loadRecords(),
    treatments: await loadTreatments(),
    deleted: loadDeletions(),
  }
}

/** Makes a new backup of the data now on this device (after a sync, so it is complete). */
export async function createBackup(kind: BackupKind = 'manual'): Promise<DriveFileInfo> {
  if (kind !== 'before-restore') await syncWithDrive()
  const folderId = await ensureDriveSubfolder(BACKUP_FOLDER_NAME)
  return writeBackup(folderId, kind, await snapshot(kind))
}

export async function listBackups(): Promise<BackupInfo[]> {
  const folderId = await ensureDriveSubfolder(BACKUP_FOLDER_NAME)
  const files = await listJsonFilesInFolder(folderId)
  return files
    .filter((f) => f.name.startsWith('backup_'))
    .map((f) => ({ ...f, kind: backupKindOf(f.name) }))
}

/**
 * One automatic backup per day, made by whichever doctor device syncs first that day,
 * and only when the data changed since the newest backup.
 */
export async function ensureDailyBackup(): Promise<void> {
  const today = localDay()
  if (localStorage.getItem(LAST_AUTO_KEY) === today) return
  const folderId = await ensureDriveSubfolder(BACKUP_FOLDER_NAME)
  const files = (await listJsonFilesInFolder(folderId)).filter((f) => f.name.startsWith('backup_'))
  const hasToday = files.some((f) => f.name.startsWith(`backup_${today}_`) && backupKindOf(f.name) === 'daily')
  if (!hasToday) {
    const data = await snapshot('daily')
    if (data.patients.length === 0 && data.treatments.length === 0) return
    const newest = files[0] // listed newest first
    const unchanged = newest?.appProperties?.hash === (await dataHash(data))
    if (!unchanged) await writeBackup(folderId, 'daily', data)
  }
  localStorage.setItem(LAST_AUTO_KEY, today)
}

export async function readBackup(file: { id: string; name: string }): Promise<BackupFile> {
  const data = await readJsonFileById<BackupFile>(file.id, file.name.endsWith('.gz'))
  if (!data || !Array.isArray(data.patients) || !Array.isArray(data.treatments)) {
    throw new Error('Not a clinic backup file')
  }
  return data
}

/**
 * Makes the clinic data equal to the backup, on every device.
 * A "before-restore" backup of the current data is made first, so a restore can be undone.
 */
export async function restoreBackup(file: { id: string; name: string }): Promise<void> {
  const backup = await readBackup(file)
  await syncWithDrive()
  await createBackup('before-restore')

  const now = Date.now()
  const restoredAt = now + 1
  const patients = backup.patients.map((r) => ({ ...r, updatedAt: restoredAt }))
  const treatments = backup.treatments.map((t) => ({ ...t, updatedAt: restoredAt }))
  const keep = new Set([...patients, ...treatments].map((r) => r.id))

  const deleted = loadDeletions()
  for (const r of [...(await loadRecords()), ...(await loadTreatments())]) {
    if (!keep.has(r.id)) deleted[r.id] = now
  }
  for (const id of keep) delete deleted[id]

  await saveRecords(patients, { skipAutoSync: true })
  await saveTreatments(treatments, { skipAutoSync: true })
  saveDeletions(deleted)
  await syncWithDrive()
  window.dispatchEvent(new Event(DATA_PULLED_EVENT))
}

export function downloadBackupToDevice(fileName: string, data: BackupFile): void {
  const name = fileName.replace(/\.gz$/, '')
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
