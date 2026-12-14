/**
 * Keeps the local copy (browser storage) and the clinic's Google Drive folder in step.
 * Google Drive is the only remote copy. No other server is involved.
 */
import { loadRecords, saveRecords, type SavedRecord } from '../lib/patients'
import { loadTreatments, saveTreatments, type SavedTreatment } from '../lib/treatments'
import type { CloudMedicalData } from '../types/cloudData'
import {
  downloadAllJsonFromDrive,
  getStoredDriveToken,
  uploadAllJsonToDrive,
} from './googleDriveService'
import { isDriveAccountLinked, setLastSyncTimestamp, usesGoogleDrive } from './syncPreferences'
import { StorageNotConfiguredError } from './fileStorage'

export function buildCloudPayload(
  patients: SavedRecord[],
  treatments: SavedTreatment[],
): CloudMedicalData {
  const maxP = patients.reduce((m, r) => Math.max(m, r.updatedAt), 0)
  const maxT = treatments.reduce((m, t) => Math.max(m, t.updatedAt), 0)
  return { patients, treatments, updatedAt: Math.max(maxP, maxT, Date.now()) }
}

export async function collectLocalMedicalData(): Promise<CloudMedicalData> {
  return buildCloudPayload(await loadRecords(), await loadTreatments())
}

export async function hasLocalDataToSync(): Promise<boolean> {
  const data = await collectLocalMedicalData()
  return data.patients.length > 0 || data.treatments.length > 0
}

/** Time of the most recent change inside a snapshot (0 when empty). */
function latestChange(data: CloudMedicalData): number {
  const maxP = data.patients.reduce((m, r) => Math.max(m, r.updatedAt ?? 0), 0)
  const maxT = data.treatments.reduce((m, t) => Math.max(m, t.updatedAt ?? 0), 0)
  return Math.max(maxP, maxT)
}

async function writeLocalFromCloud(data: CloudMedicalData): Promise<void> {
  try {
    await saveRecords(data.patients, { skipAutoSync: true })
    await saveTreatments(data.treatments, { skipAutoSync: true })
  } catch (e) {
    if (e instanceof StorageNotConfiguredError) return
    throw e
  }
}

function driveReady(): boolean {
  return usesGoogleDrive() && isDriveAccountLinked() && Boolean(getStoredDriveToken())
}

export async function pullRemoteIntoLocal(): Promise<void> {
  if (!driveReady()) return
  const local = await collectLocalMedicalData()
  try {
    const drive = await downloadAllJsonFromDrive()
    const payload = buildCloudPayload(
      drive.patients as SavedRecord[],
      drive.treatments as SavedTreatment[],
    )
    // Take the Drive copy only when it holds newer changes than this device.
    if (latestChange(payload) > latestChange(local)) await writeLocalFromCloud(payload)
  } catch (e) {
    console.warn('Drive pull skipped:', e)
  }
}

export async function pushLocalToCloud(): Promise<void> {
  const payload = await collectLocalMedicalData()
  if (payload.patients.length === 0 && payload.treatments.length === 0) return
  if (!driveReady()) throw new Error('Google Drive is not connected')
  await uploadAllJsonToDrive(payload.patients, payload.treatments)
  setLastSyncTimestamp(Date.now())
}
