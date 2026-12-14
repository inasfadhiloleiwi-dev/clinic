import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fonts.css'
import './index.css'
import App from './App.tsx'
import { setupServiceWorker } from './registerSW.ts'
import { StorageProvider } from './context/StorageContext.tsx'
import { AuthProvider } from './context/AuthContext.tsx'
import { SyncProvider } from './context/SyncContext.tsx'

setupServiceWorker()

// All tabs of one browser profile share one sign-in. If another tab signs in with a
// different account or role, reload so this tab never keeps showing (or saving as) the old one.
window.addEventListener('storage', (e) => {
  if (e.key === 'clinic_google_user' || e.key === 'medicaldata_session') window.location.reload()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <StorageProvider>
        <SyncProvider>
          <App />
        </SyncProvider>
      </StorageProvider>
    </AuthProvider>
  </StrictMode>,
)
