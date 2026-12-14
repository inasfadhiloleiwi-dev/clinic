/**
 * Sign-in without any third-party backend.
 *
 * 1. "Sign in with Google" asks Google directly (Google Identity Services) for
 *    access to the clinic's own Google Drive. The Google account becomes the user.
 * 2. Doctor / Secretary choose their role and enter their own access code.
 *    The codes are stored (hashed) in a settings file inside the clinic's Drive folder,
 *    so only someone with the clinic's Google account can ever see or change them.
 *
 * Nothing is sent anywhere except Google (sign-in and Drive).
 */
import { ALLOWED_EMAILS } from '../config'
import { connectGoogleDrive, disconnectGoogleDrive, readJsonFromDrive, writeJsonToDrive } from '../services/googleDriveService'

export type UserRole = 'doctor' | 'secretary' | 'pharmacy'

export type AppUser = {
  uid: string
  email: string
  displayName: string
  photoURL: string | null
}

export type AuthSession = {
  uid: string
  role: UserRole
  roleCode: string
}

const USER_KEY = 'clinic_google_user'
const SESSION_KEY = 'medicaldata_session'
const USER_CHANGED = 'clinic-user-changed'
export const AUTH_SESSION_UPDATED = 'medicaldata-auth-session-updated'
const SETTINGS_FILE = 'clinic_settings.json'

type ClinicSettings = { codes?: Partial<Record<UserRole, string>> }

function notifySessionUpdated(): void {
  window.dispatchEvent(new Event(AUTH_SESSION_UPDATED))
}

export function isEmailAllowed(email: string | null | undefined): boolean {
  if (!ALLOWED_EMAILS.length) return true
  if (!email) return false
  return ALLOWED_EMAILS.includes(email.toLowerCase())
}

export function getCurrentUser(): AppUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? (JSON.parse(raw) as AppUser) : null
  } catch {
    return null
  }
}

function setCurrentUser(user: AppUser | null): void {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
  else localStorage.removeItem(USER_KEY)
  window.dispatchEvent(new Event(USER_CHANGED))
}

/** Opens Google's account chooser, links Drive and returns the signed-in user. */
export async function signInWithGoogle(): Promise<AppUser> {
  const result = await connectGoogleDrive(true)
  if (!isEmailAllowed(result.email)) {
    await disconnectGoogleDrive()
    throw new Error('This Google account is not authorized.')
  }
  const user: AppUser = {
    uid: result.email.toLowerCase(),
    email: result.email,
    displayName: result.displayName || result.email.split('@')[0],
    photoURL: result.photoURL ?? null,
  }
  setCurrentUser(user)
  return user
}

/** Calls back now with the current user, and again whenever it changes. */
export function subscribeToAuth(callback: (user: AppUser | null) => void): () => void {
  const fire = () => callback(getCurrentUser())
  fire()
  window.addEventListener(USER_CHANGED, fire)
  return () => window.removeEventListener(USER_CHANGED, fire)
}

export function saveAuthSession(session: AuthSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function getAuthSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as AuthSession) : null
  } catch {
    return null
  }
}

export function clearAuthSession(): void {
  localStorage.removeItem(SESSION_KEY)
}

export function isPasswordVerified(uid: string): boolean {
  return getAuthSession()?.uid === uid
}

export function markPasswordVerified(uid: string, role: UserRole, roleCode: string): void {
  saveAuthSession({ uid, role, roleCode })
  notifySessionUpdated()
}

export function clearPasswordVerified(): void {
  clearAuthSession()
  notifySessionUpdated()
}

async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text)
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function codeHash(role: UserRole, code: string): Promise<string> {
  return sha256(`clinic:${role}:${code.trim()}`)
}

/**
 * Checks the access code of a role. The first time a role is used, the code that is
 * typed becomes that role's code (returns 'created').
 */
export async function verifyOrCreateRoleCode(
  role: UserRole,
  code: string,
): Promise<'ok' | 'created' | 'wrong'> {
  const settings = (await readJsonFromDrive<ClinicSettings>(SETTINGS_FILE)) ?? {}
  const hash = await codeHash(role, code)
  const saved = settings.codes?.[role]
  if (!saved) {
    await writeJsonToDrive(SETTINGS_FILE, { ...settings, codes: { ...settings.codes, [role]: hash } })
    return 'created'
  }
  return saved === hash ? 'ok' : 'wrong'
}

/** Changes a role's access code (used from Settings by the doctor). */
export async function changeRoleCode(role: UserRole, newCode: string): Promise<void> {
  const settings = (await readJsonFromDrive<ClinicSettings>(SETTINGS_FILE)) ?? {}
  const hash = await codeHash(role, newCode)
  await writeJsonToDrive(SETTINGS_FILE, { ...settings, codes: { ...settings.codes, [role]: hash } })
}

export async function signOut(): Promise<void> {
  clearAuthSession()
  await disconnectGoogleDrive()
  setCurrentUser(null)
  notifySessionUpdated()
}

export function getRoleLabel(role: UserRole): string {
  return role === 'doctor' ? 'Doctor' : role === 'pharmacy' ? 'Pharmacy' : 'Secretary'
}

export function getRoleLabelAr(role: UserRole): string {
  return role === 'doctor' ? 'الدكتورة' : role === 'pharmacy' ? 'الصيدلية' : 'السكرتيرة'
}
