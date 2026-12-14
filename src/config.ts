/**
 * Clinic configuration. Everything here belongs to the clinic owner only.
 *
 * GOOGLE_CLIENT_ID: the OAuth "Web client" ID created in YOUR Google Cloud project
 *   (see SETUP_AR.md). Set it in .env as VITE_GOOGLE_CLIENT_ID, or as a GitHub
 *   repository variable when the site is built by GitHub Actions.
 * ALLOWED_EMAILS: Gmail accounts that may open the system (comma separated).
 *   Leave empty to allow any Google account that you add as a "test user"
 *   in your Google Cloud consent screen.
 */
// Public identifier of the clinic's own OAuth web client (not a secret).
const DEFAULT_CLIENT_ID = '786045796464-ssjg4ukkncivp015gmh7u320v5tm4tdi.apps.googleusercontent.com'

export const GOOGLE_CLIENT_ID = ((import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim() || DEFAULT_CLIENT_ID)

export const ALLOWED_EMAILS = (import.meta.env.VITE_ALLOWED_EMAILS ?? '')
  .split(',')
  .map((e: string) => e.trim().toLowerCase())
  .filter(Boolean)

/** Google Cloud project number (public), used by the Google Picker. */
export const GOOGLE_PROJECT_NUMBER = '786045796464'

/**
 * Browser API key for the Google Picker (public by design; restrict it in Google Cloud
 * to this website and to the Google Picker API only).
 */
const DEFAULT_API_KEY = 'AIzaSyABsSKLdzl8YsutrbtxpkLu6LRQ7km9clg'
export const GOOGLE_API_KEY = ((import.meta.env.VITE_GOOGLE_API_KEY ?? '').trim() || DEFAULT_API_KEY)
