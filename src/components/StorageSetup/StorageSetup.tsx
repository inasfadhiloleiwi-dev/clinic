import { useCallback, useEffect, useState } from 'react'
import Spinner from '../Spinner/Spinner'
import styles from './StorageSetup.module.css'
import { useStorage } from '../../context/StorageContext'
import { DATA_FOLDER_NAME, PATIENTS_FILE, TREATMENTS_FILE } from '../../services/storageConstants'
import { autoLinkGoogleDrive, getStoredDriveToken } from '../../services/googleDriveService'
import { formatGoogleOAuthError } from '../../lib/googleOAuthHelp'
import {
  getDriveAccountEmail,
  isDriveAccountLinked,
  setStorageBackendMode,
} from '../../services/syncPreferences'
import { isPasswordVerified, subscribeToAuth } from '../../lib/auth'
import { Bi } from '../../i18n/bi'

export default function StorageSetup() {
  const { refresh, linkingDrive } = useStorage()
  const [loginEmail, setLoginEmail] = useState<string | null>(null)
  const [driveReady, setDriveReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [autoTried, setAutoTried] = useState(false)

  const refreshReadiness = useCallback(() => {
    setDriveReady(isDriveAccountLinked() && Boolean(getStoredDriveToken()))
  }, [])

  useEffect(() => {
    return subscribeToAuth((user) => {
      setLoginEmail(user && isPasswordVerified(user.uid) ? user.email ?? null : null)
    })
  }, [])

  useEffect(() => {
    void refreshReadiness()
  }, [refreshReadiness, linkingDrive])

  useEffect(() => {
    if (!loginEmail || autoTried || driveReady) return
    setAutoTried(true)
    setBusy(true)
    void (async () => {
      try {
        if (await autoLinkGoogleDrive(loginEmail)) {
          setStorageBackendMode('google_drive')
          await refresh()
        }
      } catch (err) {
        setError(formatGoogleOAuthError(err instanceof Error ? err.message : String(err)))
      } finally {
        setBusy(false)
        refreshReadiness()
      }
    })()
  }, [loginEmail, autoTried, driveReady, refresh, refreshReadiness])

  useEffect(() => {
    if (driveReady && !busy) void refresh()
  }, [driveReady, busy, refresh])

  const connecting = busy || linkingDrive

  return (
    <div className={styles.page}>
      <div className={styles.bgDecor} aria-hidden="true" />
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <img src={`${import.meta.env.BASE_URL}logo0.png`} alt="Dr. INAS Clinic" className={styles.logo} />
          <h1 className={styles.title}><Bi>Google Drive</Bi></h1>
          <p className={styles.subtitle}>
            ربط مجلد <strong>{DATA_FOLDER_NAME}</strong> على نفس Gmail تسجيل الدخول
          </p>
        </div>
        <p className={styles.subtitle}>{loginEmail ?? 'سجّل الدخول أولاً'}</p>
        {connecting && (
          <p className={styles.continueHint}>
            <Spinner size="sm" inline label="Connecting" /> جاري الربط… وافق على Drive إن ظهرت نافذة.
          </p>
        )}
        {error && <div className={styles.error}><Bi>{error}</Bi></div>}
        <div className={styles.filesPanel}>
          <span className={styles.filesLabel}>الملفات:</span>
          <span className={styles.chip}><Bi>{PATIENTS_FILE}</Bi></span>
          <span className={styles.chip}><Bi>{TREATMENTS_FILE}</Bi></span>
        </div>
        {getDriveAccountEmail() && driveReady && (
          <p className={styles.continueHint}>تم الربط — سيتم فتح التطبيق تلقائياً.</p>
        )}
      </div>
    </div>
  )
}
