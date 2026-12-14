import {
  PATIENTS_FILE,
  readJsonArray,
  StorageNotConfiguredError,
  writeJsonArray,
} from '../services/fileStorage'
import { notifySyncUi } from '../services/syncUiBridge'
import { recordRemovedIds } from './deletions'

export type FormState = Record<string, string>

export type PatientCategory = 'Child' | 'Woman' | 'Geriatric' | 'treatments'

export type SavedRecord = {
  id: string
  createdAt: number
  updatedAt: number
  values: FormState
  category?: PatientCategory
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
