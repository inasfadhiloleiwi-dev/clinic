import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { isPasswordVerified, subscribeToAuth } from '../lib/auth'
import { getStorageFolderLabel, StorageNotConfiguredError } from '../services/fileStorage'
import { getStoredDriveToken } from '../services/googleDriveService'
import { isDriveAccountLinked, setStorageBackendMode } from '../services/syncPreferences'

type StorageContextValue = {
  loading: boolean
  needsSetup: boolean
  needsPermission: boolean
  linkingDrive: boolean
  unsupported: boolean
  folderLabel: string
  refresh: () => Promise<void>
  selectFolder: (displayLabel?: string) => Promise<void>
  restoreAccess: () => Promise<boolean>
}

const StorageContext = createContext<StorageContextValue | null>(null)

function isDriveReady(): boolean {
  return isDriveAccountLinked() && Boolean(getStoredDriveToken())
}

export function StorageProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [needsSetup, setNeedsSetup] = useState(false)
  const [needsPermission, setNeedsPermission] = useState(false)
  const [folderLabel, setFolderLabel] = useState('')
  const [signedIn, setSignedIn] = useState(false)
  const refresh = useCallback(async () => {
    setStorageBackendMode('google_drive')
    setFolderLabel(await getStorageFolderLabel())
    if (!signedIn) {
      setNeedsSetup(false)
      setNeedsPermission(false)
      return
    }
    setNeedsSetup(!isDriveReady())
    setNeedsPermission(false)
  }, [signedIn])

  useEffect(() => {
    return subscribeToAuth((user) => {
      const verified = Boolean(user && isPasswordVerified(user.uid))
      setSignedIn(verified)
    })
  }, [])

  useEffect(() => {
    void (async () => {
      setLoading(true)
      try {
        await refresh()
      } finally {
        setLoading(false)
      }
    })()
    const onPrefs = () => void refresh()
    window.addEventListener('medicaldata-storage-mode-changed', onPrefs)
    window.addEventListener('medicaldata-drive-account-changed', onPrefs)
    return () => {
      window.removeEventListener('medicaldata-storage-mode-changed', onPrefs)
      window.removeEventListener('medicaldata-drive-account-changed', onPrefs)
    }
  }, [refresh])

  const selectFolder = useCallback(async () => {
    await refresh()
  }, [refresh])

  const restoreAccess = useCallback(async () => {
    await refresh()
    return isDriveReady()
  }, [refresh])

  const value = useMemo(
    () => ({
      loading,
      needsSetup,
      needsPermission,
      linkingDrive: false,
      unsupported: false,
      folderLabel,
      refresh,
      selectFolder,
      restoreAccess,
    }),
    [loading, needsSetup, needsPermission, folderLabel, refresh, selectFolder, restoreAccess],
  )

  return <StorageContext.Provider value={value}>{children}</StorageContext.Provider>
}

export function useStorage(): StorageContextValue {
  const ctx = useContext(StorageContext)
  if (!ctx) throw new Error('useStorage must be used within StorageProvider')
  return ctx
}

export { StorageNotConfiguredError }
