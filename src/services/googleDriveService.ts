import { formatGoogleOAuthError } from '../lib/googleOAuthHelp'
import { GOOGLE_CLIENT_ID } from '../config'
import { DATA_FOLDER_NAME, PATIENTS_FILE, TREATMENTS_FILE } from './storageConstants'
import {
  clearDriveAccount,
  clearDriveFolderId,
  getDriveAccountEmail,
  getDriveFolderId,
  isDriveAccountLinked,
  setDriveAccountEmail,
  setDriveFolderId,
} from './syncPreferences'

// drive.file: the app can only see the files it created itself (the clinic folder).
const DRIVE_SCOPES = 'https://www.googleapis.com/auth/drive.file'

const TOKEN_KEY = 'medicaldata_drive_access_token'
const TOKEN_EXPIRY_KEY = 'medicaldata_drive_token_expiry'
const GIS_SCRIPT = 'https://accounts.google.com/gsi/client'
function getClientId(): string {
  if (!GOOGLE_CLIENT_ID) {
    throw new Error('Google Client ID is missing. Set VITE_GOOGLE_CLIENT_ID (see SETUP_AR.md).')
  }
  return GOOGLE_CLIENT_ID
}

export type DriveUser = {
  email: string
  displayName: string
  photoURL: string | null
  accessToken: string
}

type TokenClient = {
  requestAccessToken: (cfg?: { prompt?: string; hint?: string }) => void
}

let tokenClient: TokenClient | null = null
let gisScriptPromise: Promise<void> | null = null

function loadGisScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Google Identity Services require a browser'))
  }
  if (window.google?.accounts?.oauth2) return Promise.resolve()
  if (gisScriptPromise) return gisScriptPromise
  gisScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = GIS_SCRIPT
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Google Identity Services'))
    document.head.appendChild(script)
  })
  return gisScriptPromise
}

function storeToken(accessToken: string, expiresInSeconds: number): void {
  sessionStorage.setItem(TOKEN_KEY, accessToken)
  sessionStorage.setItem(TOKEN_EXPIRY_KEY, String(Date.now() + expiresInSeconds * 1000 - 60_000))
}

export function getStoredDriveToken(): string | null {
  const token = sessionStorage.getItem(TOKEN_KEY)
  const expiry = Number(sessionStorage.getItem(TOKEN_EXPIRY_KEY) ?? 0)
  if (!token || Date.now() >= expiry) return null
  return token
}

function clearStoredDriveToken(): void {
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(TOKEN_EXPIRY_KEY)
}

async function readDriveApiError(res: Response): Promise<string> {
  try {
    const json = (await res.json()) as { error?: { message?: string } }
    return json.error?.message ?? res.statusText
  } catch {
    return res.statusText
  }
}

export async function verifyDriveToken(accessToken: string): Promise<boolean> {
  try {
    await ensureDriveDataFolder(accessToken)
    return true
  } catch {
    return false
  }
}

export async function verifyStoredDriveAccess(): Promise<boolean> {
  const token = getStoredDriveToken()
  return token ? verifyDriveToken(token) : false
}

async function fetchDriveUser(
  accessToken: string,
): Promise<{ email: string; displayName: string; photoURL: string | null }> {
  const res = await fetch('https://www.googleapis.com/drive/v3/about?fields=user', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
  const json = (await res.json()) as {
    user?: { emailAddress?: string; displayName?: string; photoLink?: string }
  }
  const email = json.user?.emailAddress
  if (!email) throw new Error('Google account email not available')
  return {
    email,
    displayName: json.user?.displayName ?? '',
    photoURL: json.user?.photoLink ?? null,
  }
}

export async function linkDriveWithAccessToken(
  accessToken: string,
  email: string,
  expiresInSeconds = 3600,
): Promise<void> {
  const trimmedEmail = email.trim()
  if (!trimmedEmail) throw new Error('Google account email not available')
  storeToken(accessToken, expiresInSeconds)
  setDriveAccountEmail(trimmedEmail)
  try {
    await fetchDriveUser(accessToken)
  } catch (err) {
    clearStoredDriveToken()
    clearDriveAccount()
    throw err instanceof Error ? err : new Error(String(err))
  }
}

function isDriveLinkedForEmail(email: string): boolean {
  const linked = getDriveAccountEmail()
  return (
    isDriveAccountLinked() &&
    Boolean(getStoredDriveToken()) &&
    linked?.toLowerCase() === email.trim().toLowerCase()
  )
}

type Prompt = '' | 'none' | 'consent' | 'select_account'

function requestDriveAccessToken(
  loginHint: string | undefined,
  prompt: Prompt,
): Promise<DriveUser> {
  return new Promise((resolve, reject) => {
    const oauth2 = window.google?.accounts?.oauth2
    if (!oauth2) {
      reject(new Error('Google Identity Services failed to initialize'))
      return
    }
    tokenClient = oauth2.initTokenClient({
      client_id: getClientId(),
      scope: DRIVE_SCOPES,
      error_callback: (err: { type?: string }) => {
        reject(new Error(err?.type === 'popup_closed' ? 'popup_closed' : `Google sign-in failed (${err?.type ?? 'unknown'})`))
      },
      callback: (response) => {
        if (response.error) {
          reject(new Error(formatGoogleOAuthError(String(response.error))))
          return
        }
        if (!response.access_token) {
          reject(new Error('No access token received from Google'))
          return
        }
        storeToken(response.access_token, Number(response.expires_in ?? 3600))
        void (async () => {
          try {
            const driveUser = await fetchDriveUser(response.access_token!)
            const fetchedEmail = driveUser.email
            if (
              loginHint &&
              fetchedEmail.toLowerCase() !== loginHint.trim().toLowerCase()
            ) {
              clearStoredDriveToken()
              reject(new Error('Use the same Gmail account you signed in with.'))
              return
            }
            setDriveAccountEmail(fetchedEmail)
            // The data folder is created later, only for the doctor's account.
            resolve({ ...driveUser, accessToken: response.access_token! })
          } catch (err) {
            clearStoredDriveToken()
            clearDriveAccount()
            reject(err instanceof Error ? err : new Error(String(err)))
          }
        })()
      },
    })
    tokenClient!.requestAccessToken({ prompt, ...(loginHint ? { hint: loginHint } : {}) })
  })
}

let autoLinkInFlight: Promise<boolean> | null = null

export async function autoLinkGoogleDrive(loginEmail: string): Promise<boolean> {
  const email = loginEmail.trim()
  if (!email) return false
  if (isDriveLinkedForEmail(email) && (await verifyStoredDriveAccess())) return true

  if (autoLinkInFlight) return autoLinkInFlight
  autoLinkInFlight = (async () => {
    const linked = getDriveAccountEmail()
    if (linked && linked.toLowerCase() !== email.toLowerCase()) await disconnectGoogleDrive()
    await loadGisScript()
    if (!window.google?.accounts?.oauth2) return false
    for (const prompt of ['' as const, 'none' as const]) {
      try {
        await requestDriveAccessToken(email, prompt)
        if (isDriveLinkedForEmail(email) && (await verifyStoredDriveAccess())) return true
      } catch {
        /* continue */
      }
    }
    try {
      await requestDriveAccessToken(email, 'consent')
      return isDriveLinkedForEmail(email) && (await verifyStoredDriveAccess())
    } catch {
      return false
    }
  })()
  try {
    return await autoLinkInFlight
  } finally {
    autoLinkInFlight = null
  }
}

export async function connectGoogleDrive(
  forceAccountPicker = false,
  loginHint?: string,
): Promise<DriveUser> {
  await loadGisScript()
  if (!window.google?.accounts?.oauth2) {
    throw new Error('Google Identity Services failed to initialize')
  }
  return requestDriveAccessToken(loginHint, forceAccountPicker ? 'select_account' : 'consent')
}

export async function disconnectGoogleDrive(): Promise<void> {
  clearStoredDriveToken()
  clearDriveAccount()
}

async function driveRequest(path: string, token: string, init?: RequestInit): Promise<Response> {
  return fetch(`https://www.googleapis.com/drive/v3${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, ...(init?.headers ?? {}) },
  })
}

async function verifyFolderId(token: string, folderId: string): Promise<boolean> {
  const res = await driveRequest(`/files/${folderId}?fields=id,trashed`, token)
  if (!res.ok) return false
  const json = (await res.json()) as { id?: string; trashed?: boolean }
  return Boolean(json.id && !json.trashed)
}

async function findFolderByName(token: string, name: string): Promise<string | null> {
  const q = encodeURIComponent(
    `mimeType='application/vnd.google-apps.folder' and name='${name}' and trashed=false`,
  )
  const res = await driveRequest(`/files?q=${q}&fields=files(id)&pageSize=5&spaces=drive`, token)
  if (res.status === 403 || !res.ok) return null
  const json = (await res.json()) as { files?: { id: string }[] }
  return json.files?.[0]?.id ?? null
}

async function createDataFolder(token: string): Promise<string> {
  const res = await driveRequest('/files', token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: DATA_FOLDER_NAME,
      mimeType: 'application/vnd.google-apps.folder',
    }),
  })
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
  const created = (await res.json()) as { id: string }
  return created.id
}

let folderInFlight: Promise<string> | null = null

/** Finds or creates the clinic data folder (parallel callers share one lookup). */
export async function ensureDriveDataFolder(accessToken?: string): Promise<string> {
  if (!folderInFlight) {
    folderInFlight = ensureDriveDataFolderOnce(accessToken).finally(() => {
      folderInFlight = null
    })
  }
  return folderInFlight
}

async function ensureDriveDataFolderOnce(accessToken?: string): Promise<string> {
  const token = accessToken ?? getStoredDriveToken()
  if (!token) throw new Error('Google Drive is not connected')
  const cached = getDriveFolderId()
  if (cached && (await verifyFolderId(token, cached))) return cached
  clearDriveFolderId()
  let folderId = await findFolderByName(token, DATA_FOLDER_NAME)
  if (!folderId) folderId = await createDataFolder(token)
  setDriveFolderId(folderId)
  return folderId
}

async function findFileInFolder(
  token: string,
  folderId: string,
  filename: string,
): Promise<string | null> {
  const q = encodeURIComponent(
    `'${folderId}' in parents and name='${filename}' and trashed=false`,
  )
  const res = await driveRequest(`/files?q=${q}&fields=files(id)&pageSize=1&spaces=drive`, token)
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
  const json = (await res.json()) as { files?: { id: string }[] }
  return json.files?.[0]?.id ?? null
}

export async function readJsonFromDrive<T>(filename: string): Promise<T | null> {
  const token = getStoredDriveToken()
  if (!token) throw new Error('Google Drive is not connected')
  const folderId = await ensureDriveDataFolder(token)
  const fileId = await findFileInFolder(token, folderId, filename)
  if (!fileId) return null
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error(`Failed to download ${filename}`)
  const text = await res.text()
  if (!text.trim()) return null
  return JSON.parse(text) as T
}

export async function writeJsonToDrive(filename: string, data: unknown): Promise<void> {
  const token = getStoredDriveToken()
  if (!token) throw new Error('Google Drive is not connected')
  const folderId = await ensureDriveDataFolder(token)
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const existingId = await findFileInFolder(token, folderId, filename)
  const metadata = { name: filename, mimeType: 'application/json' }
  if (existingId) {
    const form = new FormData()
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }))
    form.append('file', blob)
    const res = await fetch(
      `https://www.googleapis.com/upload/drive/v3/files/${existingId}?uploadType=multipart`,
      { method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: form },
    )
    if (!res.ok) throw new Error(`Failed to update ${filename}`)
    return
  }
  const form = new FormData()
  form.append(
    'metadata',
    new Blob([JSON.stringify({ ...metadata, parents: [folderId] })], { type: 'application/json' }),
  )
  form.append('file', blob)
  const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  })
  if (!res.ok) throw new Error(`Failed to upload ${filename}`)
}

export async function uploadAllJsonToDrive(patients: unknown[], treatments: unknown[]): Promise<void> {
  await writeJsonToDrive(PATIENTS_FILE, patients)
  await writeJsonToDrive(TREATMENTS_FILE, treatments)
}

export async function downloadAllJsonFromDrive(): Promise<{
  patients: unknown[]
  treatments: unknown[]
}> {
  const patients = (await readJsonFromDrive<unknown[]>(PATIENTS_FILE)) ?? []
  const treatments = (await readJsonFromDrive<unknown[]>(TREATMENTS_FILE)) ?? []
  return {
    patients: Array.isArray(patients) ? patients : [],
    treatments: Array.isArray(treatments) ? treatments : [],
  }
}


/* ---------- Backups: a sub-folder of files that the app never changes ---------- */

export type DriveFileInfo = {
  id: string
  name: string
  createdTime: string
  size?: string
  appProperties?: Record<string, string>
}

function requireToken(): string {
  const token = getStoredDriveToken()
  if (!token) throw new Error('Google Drive is not connected')
  return token
}

const subfolderInFlight = new Map<string, Promise<string>>()

/** Finds or creates a folder with this name inside the clinic data folder. */
export async function ensureDriveSubfolder(name: string): Promise<string> {
  let p = subfolderInFlight.get(name)
  if (!p) {
    p = ensureDriveSubfolderOnce(name).finally(() => subfolderInFlight.delete(name))
    subfolderInFlight.set(name, p)
  }
  return p
}

async function ensureDriveSubfolderOnce(name: string): Promise<string> {
  const token = requireToken()
  const parentId = await ensureDriveDataFolder(token)
  const q = encodeURIComponent(
    `'${parentId}' in parents and mimeType='application/vnd.google-apps.folder' and name='${name}' and trashed=false`,
  )
  const found = await driveRequest(`/files?q=${q}&fields=files(id)&pageSize=1&spaces=drive`, token)
  if (!found.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(found)))
  const existing = ((await found.json()) as { files?: { id: string }[] }).files?.[0]?.id
  if (existing) return existing
  const res = await driveRequest('/files', token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, mimeType: 'application/vnd.google-apps.folder', parents: [parentId] }),
  })
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
  return ((await res.json()) as { id: string }).id
}

/**
 * Creates a NEW json file (never replaces one) and marks it read-only in Drive,
 * so it cannot be edited by mistake.
 */
export async function createLockedFile(
  folderId: string,
  filename: string,
  content: Blob,
  appProperties?: Record<string, string>,
): Promise<DriveFileInfo> {
  const token = requireToken()
  const form = new FormData()
  form.append(
    'metadata',
    new Blob(
      [JSON.stringify({ name: filename, mimeType: content.type, parents: [folderId], appProperties })],
      { type: 'application/json' },
    ),
  )
  form.append('file', content)
  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,createdTime,size,appProperties',
    { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form },
  )
  if (!res.ok) throw new Error(`Failed to create ${filename}`)
  const info = (await res.json()) as DriveFileInfo
  try {
    await driveRequest(`/files/${info.id}`, token, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contentRestrictions: [{ readOnly: true, reason: 'Clinic backup: kept unchanged' }],
      }),
    })
  } catch (e) {
    console.warn('Could not lock backup file:', e)
  }
  return info
}

/**
 * Creates a NEW json file (never replaces one) and marks it read-only in Drive,
 * so it cannot be edited by mistake.
 */
export async function createLockedJsonFile(
  folderId: string,
  filename: string,
  data: unknown,
): Promise<DriveFileInfo> {
  return createLockedFile(
    folderId,
    filename,
    new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
  )
}

export async function listJsonFilesInFolder(folderId: string): Promise<DriveFileInfo[]> {
  const token = requireToken()
  const out: DriveFileInfo[] = []
  let pageToken = ''
  do {
    const q = encodeURIComponent(`'${folderId}' in parents and trashed=false`)
    const res = await driveRequest(
      `/files?q=${q}&orderBy=createdTime desc&pageSize=200&spaces=drive` +
        `&fields=nextPageToken,files(id,name,createdTime,size,appProperties)` +
        (pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''),
      token,
    )
    if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
    const json = (await res.json()) as { files?: DriveFileInfo[]; nextPageToken?: string }
    out.push(...(json.files ?? []))
    pageToken = json.nextPageToken ?? ''
  } while (pageToken)
  return out.filter((f) => f.name.endsWith('.json') || f.name.endsWith('.json.gz'))
}

export async function readJsonFileById<T>(fileId: string, gzipped = false): Promise<T> {
  const token = requireToken()
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed to download backup')
  if (!gzipped) return (await res.json()) as T
  const stream = (await res.blob()).stream().pipeThrough(new DecompressionStream('gzip'))
  return JSON.parse(await new Response(stream).text()) as T
}


/* ---------- Team sharing (doctor shares chosen files with secretary / pharmacy) ---------- */

export async function createJsonFileIn(folderId: string, filename: string, data: unknown): Promise<string> {
  const token = requireToken()
  const form = new FormData()
  form.append(
    'metadata',
    new Blob([JSON.stringify({ name: filename, mimeType: 'application/json', parents: [folderId] })], {
      type: 'application/json',
    }),
  )
  form.append('file', new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
  const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  })
  if (!res.ok) throw new Error(`Failed to create ${filename}`)
  return ((await res.json()) as { id: string }).id
}

export async function findFileIdInFolder(folderId: string, filename: string): Promise<string | null> {
  return findFileInFolder(requireToken(), folderId, filename)
}

export async function writeJsonById(fileId: string, data: unknown): Promise<void> {
  const token = requireToken()
  const res = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(data, null, 2),
  })
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
}

export async function readJsonById<T>(fileId: string): Promise<T | null> {
  const token = requireToken()
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
  const text = await res.text()
  return text.trim() ? (JSON.parse(text) as T) : null
}

export type DrivePermission = { id: string; emailAddress?: string; role: string; type: string }

export async function listFilePermissions(fileId: string): Promise<DrivePermission[]> {
  const token = requireToken()
  const res = await driveRequest(`/files/${fileId}/permissions?fields=permissions(id,emailAddress,role,type)`, token)
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
  return ((await res.json()) as { permissions?: DrivePermission[] }).permissions ?? []
}

export async function shareFileWithUser(
  fileId: string,
  email: string,
  role: 'reader' | 'writer',
  message?: string,
): Promise<void> {
  const token = requireToken()
  const params = new URLSearchParams({ sendNotificationEmail: 'true' })
  if (message) params.set('emailMessage', message)
  const res = await driveRequest(`/files/${fileId}/permissions?${params}`, token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'user', role, emailAddress: email }),
  })
  if (!res.ok) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
}

export async function removeFilePermission(fileId: string, permissionId: string): Promise<void> {
  const token = requireToken()
  const res = await driveRequest(`/files/${fileId}/permissions/${permissionId}`, token, { method: 'DELETE' })
  if (!res.ok && res.status !== 404) throw new Error(formatGoogleOAuthError(await readDriveApiError(res)))
}

/**
 * True when the signed-in account owns clinic data made by this app (the doctor's Drive).
 * Read-only: creates nothing, so it is safe to call for team members too.
 */
export async function ownsClinicData(fileNames: string[]): Promise<boolean> {
  const token = requireToken()
  const names = fileNames.map((n) => `name='${n.replace(/'/g, "\\'")}'`).join(' or ')
  const q = encodeURIComponent(`(${names}) and 'me' in owners and trashed=false`)
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id)&pageSize=1`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) return false
  const data = (await res.json()) as { files?: unknown[] }
  return Boolean(data.files?.length)
}
