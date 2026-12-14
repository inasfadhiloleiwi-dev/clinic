const MODE_KEY = 'medicaldata_storage_backend_mode'
const MODE_CONFIRMED_KEY = 'medicaldata_storage_mode_confirmed'
const DRIVE_EMAIL_KEY = 'medicaldata_drive_account_email'
const DRIVE_FOLDER_ID_KEY = 'medicaldata_drive_folder_id'
const LAST_SYNC_KEY = 'medicaldata_last_sync_at'

export type StorageBackendMode = 'google_drive'

export function getStorageBackendMode(): StorageBackendMode {
  localStorage.setItem(MODE_KEY, 'google_drive')
  return 'google_drive'
}

export function setStorageBackendMode(_mode: StorageBackendMode = 'google_drive'): void {
  localStorage.setItem(MODE_KEY, 'google_drive')
  localStorage.setItem(MODE_CONFIRMED_KEY, '1')
  window.dispatchEvent(new Event('medicaldata-storage-mode-changed'))
}

export function usesGoogleDrive(): boolean {
  return true
}

export function getDriveAccountEmail(): string | null {
  return localStorage.getItem(DRIVE_EMAIL_KEY)
}

export function setDriveAccountEmail(email: string): void {
  localStorage.setItem(DRIVE_EMAIL_KEY, email)
  window.dispatchEvent(new Event('medicaldata-drive-account-changed'))
}

export function clearDriveAccount(): void {
  localStorage.removeItem(DRIVE_EMAIL_KEY)
  localStorage.removeItem(DRIVE_FOLDER_ID_KEY)
  sessionStorage.removeItem('medicaldata_drive_access_token')
  sessionStorage.removeItem('medicaldata_drive_token_expiry')
  window.dispatchEvent(new Event('medicaldata-drive-account-changed'))
}

export function getDriveFolderId(): string | null {
  return localStorage.getItem(DRIVE_FOLDER_ID_KEY)
}

export function setDriveFolderId(folderId: string): void {
  localStorage.setItem(DRIVE_FOLDER_ID_KEY, folderId)
}

export function clearDriveFolderId(): void {
  localStorage.removeItem(DRIVE_FOLDER_ID_KEY)
}

export function isDriveAccountLinked(): boolean {
  return Boolean(getDriveAccountEmail())
}

export function getLastSyncTimestamp(): number | null {
  const raw = localStorage.getItem(LAST_SYNC_KEY)
  if (!raw) return null
  const n = Number(raw)
  return Number.isFinite(n) && n > 0 ? n : null
}

export function setLastSyncTimestamp(ms: number): void {
  localStorage.setItem(LAST_SYNC_KEY, String(ms))
  window.dispatchEvent(new Event('medicaldata-last-sync-changed'))
}
