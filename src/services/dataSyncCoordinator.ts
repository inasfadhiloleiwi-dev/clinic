/**
 * Keeps the local copy (browser storage) and the clinic's Google Drive folder in step.
 * Google Drive is the only remote copy. No other server is involved.
 *
 * Every sync merges record by record: each patient / treatment keeps its newest
 * version (by updatedAt), and deletions are shared through DELETED_FILE, so several
 * devices (phone, clinic PC, home PC) can add and edit records without overwriting
 * each other's work.
 */
import { beginVisit, loadRecords, saveRecords, type SavedRecord } from '../lib/patients'
import { loadTreatments, saveTreatments, type SavedTreatment } from '../lib/treatments'
import { loadDeletions, mergeDeletions, saveDeletions, type DeletionMap } from '../lib/deletions'
import { getStoredDriveToken, readJsonFromDrive, writeJsonToDrive } from './googleDriveService'
import { isDriveAccountLinked, setLastSyncTimestamp, usesGoogleDrive } from './syncPreferences'
import { StorageNotConfiguredError } from './fileStorage'
import { DELETED_FILE, PATIENTS_FILE, TREATMENTS_FILE } from './storageConstants'
import { readJsonById, writeJsonById } from './googleDriveService'
import { findDoctorTeam, getCachedDoctorTeam } from './teamService'
import { getAuthSession } from '../lib/auth'
import { pickFrontValues } from '../lib/roles'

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

function sameValues(a: Record<string, string>, b: Record<string, string>): boolean {
  const ka = Object.keys(a)
  return ka.length === Object.keys(b).length && ka.every((k) => a[k] === b[k])
}

function sameVisit(a?: SavedRecord['visit'], b?: SavedRecord['visit']): boolean {
  return (a?.status ?? '') === (b?.status ?? '') && (a?.at ?? 0) === (b?.at ?? 0)
}

/**
 * Doctor only: brings what the secretary entered (team_front.json) into the private
 * records, and sends the front-desk part of every record (and visit status) back.
 * Returns true when private records changed.
 */
async function syncFrontDesk(): Promise<boolean> {
  const team = await findDoctorTeam()
  if (!team) return false
  const remote = (await readJsonById<SavedRecord[]>(team.front)) ?? []
  const front = Array.isArray(remote) ? remote : []
  const deleted = loadDeletions()
  const patients = await loadRecords()
  const byId = new Map(patients.map((p) => [p.id, p]))
  let privateChanged = false

  for (const f of front) {
    if (!f || typeof f.id !== 'string') continue
    if (deleted[f.id] !== undefined && deleted[f.id] >= (f.updatedAt ?? 0)) continue
    const p = byId.get(f.id)
    const incoming = pickFrontValues(f.category, f.values ?? {})
    if (!p) {
      byId.set(f.id, { ...f, values: incoming, frontAt: f.updatedAt })
      privateChanged = true
      continue
    }
    // The secretary changed this record since the last exchange: her front-desk fields win.
      if ((f.updatedAt ?? 0) > (p.frontAt ?? 0)) {
      // The secretary put a returning patient on the waiting list: start a new visit.
      const base =
        f.visit?.status === 'waiting' && (f.visit.at ?? 0) > (p.visit?.at ?? 0) ? beginVisit(p, f.visit.at) : p
      const merged: SavedRecord = {
        ...base,
        category: f.category ?? p.category,
        values: { ...base.values, ...incoming },
        visit: (f.visit?.at ?? 0) > (p.visit?.at ?? 0) ? f.visit : p.visit,
        updatedAt: Math.max(p.updatedAt ?? 0, f.updatedAt ?? 0),
        frontAt: f.updatedAt,
      }
      byId.set(p.id, merged)
      privateChanged = true
    }
  }

  const nextPatients = [...byId.values()].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
  if (privateChanged) await saveRecords(nextPatients, { skipAutoSync: true })

  // Front copy = front-desk fields of every record the doctor keeps.
  const frontById = new Map(front.filter((f) => f && typeof f.id === 'string').map((f) => [f.id, f]))
  let frontChanged = false
  const nextFront: SavedRecord[] = []
  let frontAtBumped = false
  for (const p of nextPatients) {
    const values = pickFrontValues(p.category, p.values)
    const f = frontById.get(p.id)
    if (f && sameValues(pickFrontValues(f.category, f.values ?? {}), values) && sameVisit(f.visit, p.visit) && f.category === p.category) {
      nextFront.push(f)
      continue
    }
    const at = Math.max(p.updatedAt ?? 0, (f?.updatedAt ?? 0) + 1)
    nextFront.push({ id: p.id, createdAt: p.createdAt, updatedAt: at, category: p.category, values, visit: p.visit })
    if (p.frontAt !== at) {
      p.frontAt = at
      frontAtBumped = true
    }
    frontChanged = true
  }
  // Records removed by the doctor disappear from the front copy as well.
  if (front.length !== nextFront.length) frontChanged = true
  if (frontChanged) await writeJsonById(team.front, nextFront)
  if (frontAtBumped) await saveRecords(nextPatients, { skipAutoSync: true })
  return privateChanged
}

/** Two-way merge between this device and Drive. */
export async function syncWithDrive(): Promise<void> {
  if (!driveReady()) throw new Error('Google Drive is not connected')
  const session = getAuthSession()
  // Not signed in to a role yet (login screen): never touch Drive, so nothing is created in a member's Drive.
  if (!session) return
  const role = session.role
  if (role !== 'doctor') {
    // Team members read and write the doctor's shared files directly; just refresh the screen.
    setLastSyncTimestamp(Date.now())
    window.dispatchEvent(new Event(DATA_PULLED_EVENT))
    return
  }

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
  // Once the team is set up, the shared drug list (edited by the pharmacy too) is the
  // source of truth; the private treatments file is only kept as a copy of it.
  const treatments = getCachedDoctorTeam()
    ? localTreatments
    : mergeRecords(localTreatments, driveTreatments, deleted)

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

  let frontChanged = false
  try {
    frontChanged = await syncFrontDesk()
  } catch (e) {
    console.warn('Front desk sync skipped:', e)
  }

  setLastSyncTimestamp(Date.now())
  if (localChanged || frontChanged) window.dispatchEvent(new Event(DATA_PULLED_EVENT))
}
