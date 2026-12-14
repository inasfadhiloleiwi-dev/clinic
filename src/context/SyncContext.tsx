import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { getAuthSession, subscribeToAuth } from '../lib/auth'
import { syncWithDrive } from '../services/dataSyncCoordinator'
import { ensureDailyBackup } from '../services/backupService'
import {
  getStoredDriveToken,
} from '../services/googleDriveService'
import {
  getDriveAccountEmail,
  getLastSyncTimestamp,
  isDriveAccountLinked,
  setLastSyncTimestamp,
  usesGoogleDrive,
} from '../services/syncPreferences'
import { registerSyncUiHandler } from '../services/syncUiBridge'

export type SyncStatus =
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'offline'
  | 'error'
  | 'drive_disconnected'

type SyncContextValue = {
  status: SyncStatus
  statusMessage: string
  driveEmail: string | null
  lastSyncedAt: number | null
  triggerSync: () => Promise<boolean>
  notifyDataChanged: () => void
}

const SyncContext = createContext<SyncContextValue | null>(null)

function formatStatusMessage(status: SyncStatus): string {
  switch (status) {
    case 'syncing':
      return 'Syncing…'
    case 'synced':
      return 'Synced'
    case 'offline':
      return 'Offline'
    case 'error':
      return 'Sync error'
    case 'drive_disconnected':
      return 'Drive not connected'
    default:
      return 'Ready'
  }
}

export function SyncProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<SyncStatus>('idle')
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(getLastSyncTimestamp)
  const [driveEmail, setDriveEmail] = useState(getDriveAccountEmail)
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true)
  const autoSyncTimerRef = useRef<number | null>(null)
  const syncInFlightRef = useRef<Promise<boolean> | null>(null)

  const refreshPrefs = useCallback(() => setDriveEmail(getDriveAccountEmail()), [])

  const markSyncSuccess = useCallback(() => {
    const at = Date.now()
    setLastSyncTimestamp(at)
    setLastSyncedAt(at)
    setStatus('synced')
    window.setTimeout(() => setStatus('idle'), 3500)
  }, [])

  const notifyDataChanged = useCallback(() => {
    const canDrive =
      usesGoogleDrive() && isDriveAccountLinked() && Boolean(getStoredDriveToken())

    if (!canDrive) return

    if (autoSyncTimerRef.current) window.clearTimeout(autoSyncTimerRef.current)

    if (!online) {
      setStatus('offline')
      return
    }

    autoSyncTimerRef.current = window.setTimeout(() => {
      void (async () => {
        setStatus('syncing')
        try {
          await syncWithDrive()
          markSyncSuccess()
        } catch (e) {
          console.error('Auto sync failed:', e)
          setStatus('error')
        }
      })()
    }, 600)
  }, [online, markSyncSuccess])

  useEffect(() => {
    registerSyncUiHandler(notifyDataChanged)
    return () => {
      registerSyncUiHandler(null)
      if (autoSyncTimerRef.current) window.clearTimeout(autoSyncTimerRef.current)
    }
  }, [notifyDataChanged])

  useEffect(() => {
    const onPrefs = () => refreshPrefs()
    const onSync = () => setLastSyncedAt(getLastSyncTimestamp())
    window.addEventListener('medicaldata-drive-account-changed', onPrefs)
    window.addEventListener('medicaldata-last-sync-changed', onSync)
    return () => {
      window.removeEventListener('medicaldata-drive-account-changed', onPrefs)
      window.removeEventListener('medicaldata-last-sync-changed', onSync)
    }
  }, [refreshPrefs])

  useEffect(() => {
    const onOnline = () => setOnline(true)
    const onOffline = () => {
      setOnline(false)
      setStatus('offline')
    }
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  const runSync = useCallback(
    async (): Promise<boolean> => {
      if (syncInFlightRef.current) return syncInFlightRef.current

      if (!online) {
        setStatus('offline')
        return false
      }
      const canDrive =
        usesGoogleDrive() && isDriveAccountLinked() && Boolean(getStoredDriveToken())

      if (!canDrive) {
        setStatus(getDriveAccountEmail() ? 'drive_disconnected' : 'idle')
        return false
      }

      setStatus('syncing')

      const task = (async () => {
        try {
          await syncWithDrive()
          markSyncSuccess()
          if ((getAuthSession()?.role ?? 'doctor') === 'doctor') {
            void ensureDailyBackup().catch((e) => console.warn('Daily backup skipped:', e))
          }
          return true
        } catch (e) {
          console.error('Sync failed:', e)
          setStatus('error')
          return false
        } finally {
          syncInFlightRef.current = null
        }
      })()

      syncInFlightRef.current = task
      return task
    },
    [online, markSyncSuccess],
  )

  useEffect(() => {
    return subscribeToAuth((user) => {
      if (!user) return
      const canDrive =
        usesGoogleDrive() && isDriveAccountLinked() && Boolean(getStoredDriveToken())
      if (canDrive) void runSync()
    })
  }, [runSync])

  // Bring in changes made on other devices: when the app comes back to the
  // screen, when the connection returns, and every 20 seconds while it is open.
  useEffect(() => {
    const canDrive = () =>
      Boolean(getAuthSession()) &&
      usesGoogleDrive() &&
      isDriveAccountLinked() &&
      Boolean(getStoredDriveToken())
    const tick = () => {
      if (document.visibilityState === 'visible' && navigator.onLine && canDrive()) void runSync()
    }
    const timer = window.setInterval(tick, 20_000)
    document.addEventListener('visibilitychange', tick)
    window.addEventListener('online', tick)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
      window.removeEventListener('online', tick)
    }
  }, [runSync])

  const value = useMemo(
    () => ({
      status,
      statusMessage: formatStatusMessage(status),
      driveEmail,
      lastSyncedAt,
      triggerSync: () => runSync(),
      notifyDataChanged,
    }),
    [status, driveEmail, lastSyncedAt, runSync, notifyDataChanged],
  )

  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>
}

export function useSync(): SyncContextValue {
  const ctx = useContext(SyncContext)
  if (!ctx) throw new Error('useSync must be used within SyncProvider')
  return ctx
}
