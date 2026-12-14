import {
  TREATMENTS_FILE,
  readJsonArray,
  StorageNotConfiguredError,
  writeJsonArray,
} from '../services/fileStorage'
import { notifySyncUi } from '../services/syncUiBridge'
import { recordRemovedIds } from './deletions'

export type TreatmentFormState = Record<string, string>

export type SavedTreatment = {
  id: string
  createdAt: number
  updatedAt: number
  values: TreatmentFormState
}

export async function loadTreatments(): Promise<SavedTreatment[]> {
  try {
    return await readJsonArray<SavedTreatment>(TREATMENTS_FILE)
  } catch (error) {
    if (error instanceof StorageNotConfiguredError) return []
    console.error('Error loading treatments:', error)
    return []
  }
}

export type SaveOptions = { skipAutoSync?: boolean }

export async function saveTreatments(
  treatments: SavedTreatment[],
  options?: SaveOptions,
): Promise<void> {
  try {
    if (!options?.skipAutoSync) recordRemovedIds(await loadTreatments(), treatments)
    await writeJsonArray(TREATMENTS_FILE, treatments)
    if (!options?.skipAutoSync) notifySyncUi()
  } catch (error) {
    console.error('Error saving treatments:', error)
    throw error
  }
}

export async function addTreatment(values: TreatmentFormState): Promise<SavedTreatment> {
  const treatments = await loadTreatments()
  const now = Date.now()
  const treatment: SavedTreatment = {
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    updatedAt: now,
    values,
  }
  treatments.unshift(treatment)
  await saveTreatments(treatments)
  return treatment
}

export async function updateTreatment(
  id: string,
  values: TreatmentFormState,
): Promise<SavedTreatment | null> {
  const treatments = await loadTreatments()
  const idx = treatments.findIndex((t) => t.id === id)
  const existing = treatments[idx]
  if (!existing) return null
  const updated: SavedTreatment = { ...existing, values, updatedAt: Date.now() }
  treatments[idx] = updated
  await saveTreatments(treatments)
  return updated
}

export async function deleteTreatment(id: string): Promise<void> {
  const treatments = await loadTreatments()
  await saveTreatments(treatments.filter((t) => t.id !== id))
}

export async function getTreatment(id: string): Promise<SavedTreatment | null> {
  const treatments = await loadTreatments()
  return treatments.find((t) => t.id === id) ?? null
}
