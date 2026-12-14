/**
 * Keeps the local copy (browser storage) and the clinic's Google Drive folder in step.
 * Google Drive is the only remote copy. No other server is involved.
 *
 * Every sync merges record by record: each patient / treatment keeps its newest
 * version (by updatedAt), and deletions are shared through DELETED_FILE, so several
 * devices (phone, clinic PC, home PC) can add and edit records without overwriting
 * each other's work.
 */
import { loadRecords, saveRecords, type SavedRecord } from '../lib/patients'
import { loadTreatments, saveTreatments, type SavedTreatment } from '../lib/treatments'
import { loadDeletions, mergeDeletions, saveDeletions, type DeletionMap } from '../lib/deletions'
import { getStoredDriveToken, readJsonFromDrive, writeJsonToDrive } from './googleDriveService'
import { isDriveAccountLinked, setLastSyncTimestamp, usesGoogleDrive } from './syncPreferences'
import { StorageNotConfiguredError } from './fileStorage'
import { DELETED_FILE, PATIENTS_FILE, TREATMENTS_FILE } from './storageConstants'

/** Fired on window when a sync brought changes from another device into this one. */
export const DATA_PULLED_EVENT = 'clinic-data-pulled'

type Rec = { id: string; createdAt?: number; updatedAt: number }

function asArray<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : []
}

function asMap(v: unknown): DeletionMap {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as DeletionMap) : {}
}

/** Newest version of every record from both sides, minus records deleted after their last edit. */
export function mergeRecords<T extends Rec>(local: T[], remote: T[], deleted: DeletionMap): T[] {
  const byId = new Map<string, T>()
  for (const r of [...local, ...remote]) {
    if (!r || typeof r.id !== 'string') continue
    const prev = byId.get(r.id)
    if (!prev || (r.updatedAt ?? 0) > (prev.updatedAt ?? 0)) byId.set(r.id, r)
  }
  const out: T[] = []
  for (const r of byId.values()) {
    const delAt = deleted[r.id]
    if (delAt !== undefined && delAt >= (r.updatedAt ?? 0)) continue
    out.push(r)
  }
  // Newest first, as the app lists them.
  return out.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
}

function sameContent<T extends Rec>(a: T[], b: T[]): boolean {
  if (a.length !== b.length) return false
  const m = new Map(a.map((r) => [r.id, r.updatedAt]))
  return b.every((r) => m.get(r.id) === r.updatedAt)
}

function sameMap(a: DeletionMap, b: DeletionMap): boolean {
  const ka = Object.keys(a)
  return ka.length === Object.keys(b).length && ka.every((k) => a[k] === b[k])
}

function driveReady(): boolean {
  return usesGoogleDrive() && isDriveAccountLinked() && Boolean(getStoredDriveToken())
}

/** Two-way merge between this device and Drive. */
export async function syncWithDrive(): Promise<void> {
  if (!driveReady()) throw new Error('Google Drive is not connected')

  const [remoteP, remoteT, remoteD] = await Promise.all([
    readJsonFromDrive<unknown>(PATIENTS_FILE),
    readJsonFromDrive<unknown>(TREATMENTS_FILE),
    readJsonFromDrive<unknown>(DELETED_FILE),
  ])
  const drivePatients = asArray<SavedRecord>(remoteP)
  const driveTreatments = asArray<SavedTreatment>(remoteT)
  const driveDeleted = asMap(remoteD)

  const localPatients = await loadRecords()
  const localTreatments = await loadTreatments()
  const localDeleted = loadDeletions()

  const deleted = mergeDeletions(localDeleted, driveDeleted)
  const patients = mergeRecords(localPatients, drivePatients, deleted)
  const treatments = mergeRecords(localTreatments, driveTreatments, deleted)

  let localChanged = false
  try {
    if (!sameContent(localPatients, patients)) {
      await saveRecords(patients, { skipAutoSync: true })
      localChanged = true
    }
    if (!sameContent(localTreatments, treatments)) {
      await saveTreatments(treatments, { skipAutoSync: true })
      localChanged = true
    }
  } catch (e) {
    if (!(e instanceof StorageNotConfiguredError)) throw e
  }
  if (!sameMap(localDeleted, deleted)) saveDeletions(deleted)

  if (!sameContent(drivePatients, patients)) await writeJsonToDrive(PATIENTS_FILE, patients)
  if (!sameContent(driveTreatments, treatments)) await writeJsonToDrive(TREATMENTS_FILE, treatments)
  if (!sameMap(driveDeleted, deleted)) await writeJsonToDrive(DELETED_FILE, deleted)

  setLastSyncTimestamp(Date.now())
  if (localChanged) window.dispatchEvent(new Event(DATA_PULLED_EVENT))
}
