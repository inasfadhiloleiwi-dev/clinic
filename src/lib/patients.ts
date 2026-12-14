import {
  PATIENTS_FILE,
  readJsonArray,
  StorageNotConfiguredError,
  writeJsonArray,
} from '../services/fileStorage'
import { notifySyncUi } from '../services/syncUiBridge'
import { recordRemovedIds } from './deletions'
import { getAuthSession } from './auth'
import { pickFrontValues } from './roles'

export type FormState = Record<string, string>

export type PatientCategory = 'Child' | 'Woman' | 'Geriatric' | 'treatments'

export type SavedRecord = {
  id: string
  createdAt: number
  updatedAt: number
  values: FormState
  category?: PatientCategory
  /** Waiting list: set by the secretary when the patient arrives, cleared by the doctor. */
  visit?: { status: 'waiting' | 'seen'; at: number }
  /** Doctor's copy only: updatedAt of the front-desk version last exchanged with the secretary. */
  frontAt?: number
  /** Earlier visits of a returning patient: fixed copies, oldest first (doctor's copy only). */
  visits?: VisitSnapshot[]
}

export type VisitSnapshot = { at: number; values: FormState }

function hasClinicalData(r: SavedRecord): boolean {
  const front = pickFrontValues(r.category, r.values)
  return Object.entries(r.values).some(([k, v]) => {
    if (k in front || typeof v !== 'string') return false
    const t = v.trim()
    return t !== '' && t !== '[]'
  })
}

/**
 * Puts a returning patient on the waiting list. When the record already holds a finished
 * visit, a fixed copy of it goes into the visit history and the prescription starts empty;
 * everything else stays in the file for the doctor to update.
 */
export function beginVisit(r: SavedRecord, at: number): SavedRecord {
  const waiting = { status: 'waiting' as const, at }
  if (r.visit?.status === 'waiting' || !hasClinicalData(r)) return { ...r, visit: waiting }
  const snapshot: VisitSnapshot = { at: r.visit?.at ?? r.updatedAt ?? r.createdAt, values: { ...r.values } }
  return {
    ...r,
    visits: [...(r.visits ?? []), snapshot],
    values: { ...r.values, treatments: '[]' },
    visit: waiting,
  }
}

export async function loadRecords(): Promise<SavedRecord[]> {
  try {
    return await readJsonArray<SavedRecord>(PATIENTS_FILE)
  } catch (error) {
    if (error instanceof StorageNotConfiguredError) return []
    console.error('Error loading records:', error)
    return []
  }
}

export type SaveOptions = { skipAutoSync?: boolean }

export async function saveRecords(records: SavedRecord[], options?: SaveOptions): Promise<void> {
  try {
    if (!options?.skipAutoSync) recordRemovedIds(await loadRecords(), records)
    await writeJsonArray(PATIENTS_FILE, records)
    if (!options?.skipAutoSync) notifySyncUi()
  } catch (error) {
    console.error('Error saving records:', error)
    throw error
  }
}

export async function addRecord(
  values: FormState,
  category?: SavedRecord['category'],
): Promise<SavedRecord> {
  const records = await loadRecords()
  const now = Date.now()
  const record: SavedRecord = {
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    updatedAt: now,
    values,
    category,
    // A patient registered by the secretary goes straight to the doctor's waiting list.
    ...(getAuthSession()?.role === 'secretary' ? { visit: { status: 'waiting' as const, at: now } } : {}),
  }
  records.unshift(record)
  await saveRecords(records)
  return record
}

export async function updateRecord(
  id: string,
  values: FormState,
  category?: SavedRecord['category'],
): Promise<SavedRecord | null> {
  const records = await loadRecords()
  const idx = records.findIndex((r) => r.id === id)
  if (idx === -1) return null
  const updated: SavedRecord = { ...records[idx], values, category, updatedAt: Date.now() }
  records[idx] = updated
  await saveRecords(records)
  return updated
}

export async function deleteRecord(id: string): Promise<void> {
  const records = await loadRecords()
  await saveRecords(records.filter((r) => r.id !== id))
}

export async function getRecord(id: string): Promise<SavedRecord | null> {
  const records = await loadRecords()
  return records.find((r) => r.id === id) ?? null
}

/** Puts a patient on (or takes them off) the doctor's waiting list. */
export async function setVisitStatus(id: string, status: 'waiting' | 'seen'): Promise<void> {
  const records = await loadRecords()
  const idx = records.findIndex((r) => r.id === id)
  if (idx === -1) return
  const now = Date.now()
  const r = records[idx]
  records[idx] = status === 'waiting' ? { ...beginVisit(r, now), updatedAt: now } : { ...r, visit: { status, at: now }, updatedAt: now }
  await saveRecords(records)
}
