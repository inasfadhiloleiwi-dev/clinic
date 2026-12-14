/**
 * Google Picker: lets a team member open the clinic files the doctor shared with
 * them. Opening a file this way gives this app access to that file only.
 */
import { GOOGLE_API_KEY, GOOGLE_PROJECT_NUMBER } from '../config'
import { getStoredDriveToken } from './googleDriveService'

type PickerDoc = { id: string; name: string }

type PickerWindow = Window & {
  gapi?: { load: (name: string, cb: () => void) => void }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  google?: any
}
const w = window as PickerWindow

let apiPromise: Promise<void> | null = null

function loadPickerApi(): Promise<void> {
  if (apiPromise) return apiPromise
  apiPromise = new Promise((resolve, reject) => {
    const done = () => w.gapi!.load('picker', () => resolve())
    if (w.gapi) return done()
    const s = document.createElement('script')
    s.src = 'https://apis.google.com/js/api.js'
    s.async = true
    s.onload = done
    s.onerror = () => {
      apiPromise = null
      reject(new Error('Could not load Google Picker'))
    }
    document.head.appendChild(s)
  })
  return apiPromise
}

export function isPickerConfigured(): boolean {
  return Boolean(GOOGLE_API_KEY)
}

/** Opens the picker on "Shared with me" and resolves with the chosen files ([] if cancelled). */
export async function pickSharedClinicFiles(): Promise<PickerDoc[]> {
  if (!GOOGLE_API_KEY) throw new Error('Google Picker API key is not set')
  const token = getStoredDriveToken()
  if (!token) throw new Error('Google Drive is not connected')
  await loadPickerApi()
  const g = w.google
  return new Promise((resolve) => {
    const view = new g.picker.DocsView(g.picker.ViewId.DOCS)
      .setOwnedByMe(false)
      .setIncludeFolders(true)
      .setMode(g.picker.DocsViewMode.LIST)
      .setQuery('team_')
    const picker = new g.picker.PickerBuilder()
      .addView(view)
      .enableFeature(g.picker.Feature.MULTISELECT_ENABLED)
      .setOAuthToken(token)
      .setDeveloperKey(GOOGLE_API_KEY)
      .setAppId(GOOGLE_PROJECT_NUMBER)
      .setTitle('اختر ملفات العيادة (team_...) — Select the clinic files')
      .setCallback((data: { action: string; docs?: PickerDoc[] }) => {
        if (data.action === g.picker.Action.PICKED) {
          resolve((data.docs ?? []).map((d) => ({ id: d.id, name: d.name })))
        } else if (data.action === g.picker.Action.CANCEL) {
          resolve([])
        }
      })
      .build()
    picker.setVisible(true)
  })
}
