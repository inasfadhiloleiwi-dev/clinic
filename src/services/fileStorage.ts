import { readJsonFromDrive, writeJsonToDrive, getStoredDriveToken } from './googleDriveService'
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

export async function readJsonArray<T>(filename: string): Promise<T[]> {
  if (!isDriveAccountLinked() || !getStoredDriveToken()) {
    throw new StorageNotConfiguredError()
  }
  return readJsonArrayFromDrive<T>(filename)
}

export async function writeJsonArray<T>(filename: string, items: T[]): Promise<void> {
  if (!isDriveAccountLinked() || !getStoredDriveToken()) {
    throw new StorageNotConfiguredError()
  }
  await writeJsonToDrive(filename, items)
}
