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
export const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim()

export const ALLOWED_EMAILS = (import.meta.env.VITE_ALLOWED_EMAILS ?? '')
  .split(',')
  .map((e: string) => e.trim().toLowerCase())
  .filter(Boolean)
