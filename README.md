# Dr. INAS Clinic — Medical Data

Clinic records system (React + TypeScript + Vite). Runs in the browser and can be installed as an app (PWA).

- **No backend, no third-party services.** Sign-in and storage use only the clinic's own Google account:
  data is kept in the browser (IndexedDB) and synced to the folder `Medical Data Management`
  in the clinic's Google Drive (`drive.file` scope: the app can see only the files it created).
- **Access:** Google sign-in (optionally limited by `VITE_ALLOWED_EMAILS`) + a Doctor / Secretary access code.
  Codes are stored hashed in `clinic_settings.json` inside the same Drive folder; the first code typed for a role becomes its code,
  and the doctor can change codes from Settings.
- **Bilingual UI:** every English label shows its Arabic translation (`src/i18n/`). Edit translations in `src/i18n/ar.ts`.

## Setup
See `SETUP_AR.md` (Arabic, step by step): create the Google OAuth client in your own Google Cloud project,
then set the repository variables `VITE_GOOGLE_CLIENT_ID` and `VITE_ALLOWED_EMAILS`. Every push to `main`
deploys to GitHub Pages through `.github/workflows/deploy-pages.yml`.

## Development
```
cp .env.example .env   # fill in the client ID
npm ci
npm run dev
```
