import {
  readJsonFromDrive,
  writeJsonToDrive,
  getStoredDriveToken,
  readJsonById,
  writeJsonById,
} from './googleDriveService'
import { getAuthSession, getCurrentUser } from '../lib/auth'
import { getCachedDoctorTeam, getMemberLink } from './teamService'
import { isDriveAccountLinked } from './syncPreferences'
import { DATA_FOLDER_NAME, PATIENTS_FILE, TREATMENTS_FILE } from './storageConstants'

export { DATA_FOLDER_NAME, PATIENTS_FILE, TREATMENTS_FILE }

export class StorageNotConfiguredError extends Error {
  constructor() {
    super('Google Drive is not connected')
    this.name = 'StorageNotConfiguredError'
  }
}

export class FileSystemAccessUnsupportedError extends Error {
  constructor() {
    super('Local folder storage is no longer supported.')
    this.name = 'FileSystemAccessUnsupportedError'
  }
}

export function isFileSystemAccessSupported(): boolean {
  return false
}

export async function getStorageAccessState(): Promise<'none' | 'ready' | 'needs_permission'> {
  return isDriveAccountLinked() && getStoredDriveToken() ? 'ready' : 'none'
}

export async function hasSavedStorageDirectory(): Promise<boolean> {
  return false
}

export async function restoreStorageAccess(): Promise<boolean> {
  return isDriveAccountLinked() && Boolean(getStoredDriveToken())
}

export async function hasStorageDirectory(): Promise<boolean> {
  return restoreStorageAccess()
}

export async function getStorageFolderLabel(): Promise<string> {
  return DATA_FOLDER_NAME
}

export async function pickStorageDirectory(): Promise<never> {
  throw new FileSystemAccessUnsupportedError()
}

export async function changeStorageDirectory(): Promise<never> {
  throw new FileSystemAccessUnsupportedError()
}

export async function setStorageFolderLabel(_label: string): Promise<void> {}

async function readJsonArrayFromDrive<T>(filename: string): Promise<T[]> {
  const data = await readJsonFromDrive<T[]>(filename)
  if (!data) return []
  if (!Array.isArray(data)) throw new Error(`Invalid format in ${filename}`)
  return data
}

/**
 * Which Drive file holds a list for the signed-in role:
 * - secretary: patients -> the doctor's shared team_front.json
 * - pharmacy: treatments -> the doctor's shared team_drugs.json
 * - doctor: treatments -> team_drugs.json once the team is set up (a private copy is
 *   kept in sync too); patients -> her private medical_patients.json
 */
function sharedFileFor(filename: string): string | null | 'denied' {
  const role = getAuthSession()?.role ?? 'doctor'
  if (role === 'doctor') {
    if (filename === TREATMENTS_FILE) return getCachedDoctorTeam()?.drugs ?? null
    return null
  }
  const link = getMemberLink(getCurrentUser()?.email)
  if (role === 'secretary' && filename === PATIENTS_FILE) return link?.front ?? 'denied'
  if (role === 'pharmacy' && filename === TREATMENTS_FILE) return link?.drugs ?? 'denied'
  return 'denied'
}

export async function readJsonArray<T>(filename: string): Promise<T[]> {
  if (!isDriveAccountLinked() || !getStoredDriveToken()) {
    throw new StorageNotConfiguredError()
  }
  const shared = sharedFileFor(filename)
  if (shared === 'denied') return []
  if (shared) {
    const data = await readJsonById<T[]>(shared)
    return Array.isArray(data) ? data : []
  }
  return readJsonArrayFromDrive<T>(filename)
}

export async function writeJsonArray<T>(filename: string, items: T[]): Promise<void> {
  if (!isDriveAccountLinked() || !getStoredDriveToken()) {
    throw new StorageNotConfiguredError()
  }
  const shared = sharedFileFor(filename)
  if (shared === 'denied') throw new Error('This role cannot change this list')
  if (shared) {
    await writeJsonById(shared, items)
    return
  }
  await writeJsonToDrive(filename, items)
}
