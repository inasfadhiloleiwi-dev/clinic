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
