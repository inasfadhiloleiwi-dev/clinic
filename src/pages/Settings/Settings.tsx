import { useEffect, useState } from 'react'
import { FaRedo, FaSync } from 'react-icons/fa'
import { SiGoogledrive } from 'react-icons/si'
import styles from './Settings.module.css'
import ModalNotification from '../../components/modalNotification/ModalNotification'
import { useSync } from '../../context/SyncContext'
import { useAuthProfile } from '../../context/AuthContext'
import { DATA_FOLDER_NAME, PATIENTS_FILE, TREATMENTS_FILE } from '../../services/storageConstants'
import { getStoredDriveToken } from '../../services/googleDriveService'
import {
  getDriveAccountEmail,
  getLastSyncTimestamp,
  isDriveAccountLinked,
} from '../../services/syncPreferences'
import appVersionRaw from '../../app-version.txt?raw'
import { Bi } from '../../i18n/bi'
import { isArabicEnabled, setArabicEnabled } from '../../i18n/translate'
import { changeRoleCode, type UserRole } from '../../lib/auth'
import {
  BACKUP_FOLDER_NAME,
  createBackup,
  downloadBackupToDevice,
  listBackups,
  readBackup,
  restoreBackup,
  type BackupInfo,
} from '../../services/backupService'

const BACKUP_KIND_LABEL: Record<BackupInfo['kind'], string> = {
  manual: 'Manual · يدوية',
  daily: 'Daily (automatic) · يومية تلقائية',
  'before-restore': 'Before restore · قبل الاسترجاع',
  other: 'Backup · نسخة',
}

const appVersion = appVersionRaw.trim()
const [versionNumber, versionDate] = appVersion.includes(' - ')
  ? (appVersion.split(' - ').map((part) => part.trim()) as [string, string])
  : ([appVersion, ''] as const)

function formatSyncDateTime(ms: number | null): string {
  if (!ms) return '—'
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(ms))
}

export default function Settings() {
  const { status, statusMessage, driveEmail, lastSyncedAt, triggerSync } = useSync()
  const { profile } = useAuthProfile()
  const [linkedDriveEmail, setLinkedDriveEmail] = useState(getDriveAccountEmail)
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [syncBusy, setSyncBusy] = useState(false)
  const [codeRole, setCodeRole] = useState<UserRole>('secretary')
  const [newCode, setNewCode] = useState('')
  const [codeBusy, setCodeBusy] = useState(false)
  const [backups, setBackups] = useState<BackupInfo[] | null>(null)
  const [backupBusy, setBackupBusy] = useState(false)

  useEffect(() => {
    setLinkedDriveEmail(driveEmail ?? getDriveAccountEmail())
  }, [driveEmail])

  const notify = (message: string) => {
    setNotificationMessage(message)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleManualSync = async () => {
    if (!isDriveAccountLinked() || !getStoredDriveToken()) {
      notify('اربط Google Drive من شاشة تسجيل الدخول أولاً.')
      return
    }
    setSyncBusy(true)
    try {
      const ok = await triggerSync()
      notify(ok ? 'تمت المزامنة بنجاح.' : 'فشلت المزامنة.')
    } catch {
      notify('فشلت المزامنة.')
    } finally {
      setSyncBusy(false)
    }
  }

  const handleChangeCode = async () => {
    if (newCode.trim().length < 4) {
      notify('رمز الدخول يجب أن يكون 4 أحرف أو أرقام على الأقل')
      return
    }
    setCodeBusy(true)
    try {
      await changeRoleCode(codeRole, newCode)
      setNewCode('')
      notify('تم تغيير رمز الدخول بنجاح')
    } catch {
      notify('فشل تغيير الرمز. تأكد من الاتصال بالإنترنت وبالدرايف.')
    } finally {
      setCodeBusy(false)
    }
  }

  const driveOk = () => {
    if (!isDriveAccountLinked() || !getStoredDriveToken()) {
      notify('اربط Google Drive من شاشة تسجيل الدخول أولاً.')
      return false
    }
    return true
  }

  const refreshBackups = async () => {
    setBackups(await listBackups())
  }

  const handleCreateBackup = async () => {
    if (!driveOk()) return
    setBackupBusy(true)
    try {
      await createBackup('manual')
      await refreshBackups()
      notify('تم حفظ نسخة احتياطية جديدة في الدرايف.')
    } catch (e) {
      console.error(e)
      notify('فشل حفظ النسخة الاحتياطية. تأكد من الاتصال بالإنترنت.')
    } finally {
      setBackupBusy(false)
    }
  }

  const handleShowBackups = async () => {
    if (!driveOk()) return
    setBackupBusy(true)
    try {
      await refreshBackups()
    } catch (e) {
      console.error(e)
      notify('تعذر تحميل قائمة النسخ الاحتياطية.')
    } finally {
      setBackupBusy(false)
    }
  }

  const handleDownloadBackup = async (b: BackupInfo) => {
    setBackupBusy(true)
    try {
      downloadBackupToDevice(b.name, await readBackup(b.id))
    } catch (e) {
      console.error(e)
      notify('تعذر تنزيل النسخة.')
    } finally {
      setBackupBusy(false)
    }
  }

  const handleRestoreBackup = async (b: BackupInfo) => {
    const when = formatSyncDateTime(Date.parse(b.createdTime))
    const ok = window.confirm(
      `Restore the backup of ${when}?\n` +
        `هل تريد استرجاع نسخة ${when}؟\n\n` +
        'ستصبح بيانات المنظومة على كل الأجهزة مثل هذه النسخة. ' +
        'سيتم أولاً حفظ نسخة من البيانات الحالية (قبل الاسترجاع) حتى يمكن التراجع.',
    )
    if (!ok) return
    setBackupBusy(true)
    try {
      await restoreBackup(b.id)
      await refreshBackups()
      notify('تم الاسترجاع بنجاح.')
    } catch (e) {
      console.error(e)
      notify('فشل الاسترجاع. لم تتغير البيانات.')
    } finally {
      setBackupBusy(false)
    }
  }

  const lastSyncMs = lastSyncedAt ?? getLastSyncTimestamp()
  const accountEmail =
    linkedDriveEmail && isDriveAccountLinked()
      ? linkedDriveEmail
      : profile?.email ?? '—'
  const syncing = syncBusy || status === 'syncing'

  return (
    <>
      <div className={styles.page} dir="ltr">
        <div className={styles.sections}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={`${styles.iconBadge} ${styles.iconDrive}`} aria-hidden>
                <SiGoogledrive className="h-5 w-5" />
              </span>
              <div>
                <h2 className={styles.cardTitle}><Bi>{"Storage & sync"}</Bi></h2>
                <p className={styles.cardDesc}>
                  <Bi>Google Drive · folder</Bi>{' '} <strong>{DATA_FOLDER_NAME}</strong> {' '}<Bi>· same Gmail as sign-in</Bi>
                </p>
              </div>
            </div>
            <dl className={styles.infoGrid}>
              <div className={styles.infoRow}>
                <dt><Bi>Account</Bi></dt>
                <dd className={styles.email}><Bi>{accountEmail}</Bi></dd>
              </div>
              <div className={styles.infoRow}>
                <dt><Bi>Folder</Bi></dt>
                <dd>{DATA_FOLDER_NAME}</dd>
              </div>
              <div className={styles.infoRow}>
                <dt><Bi>Files</Bi></dt>
                <dd className={styles.files}>
                  <Bi>{PATIENTS_FILE}</Bi> · <Bi>{TREATMENTS_FILE}</Bi>
                </dd>
              </div>
              <div className={styles.infoRow}>
                <dt><Bi>Status</Bi></dt>
                <dd>
                  <span className={`${styles.statusPill} ${styles[`status_${status}`] ?? ''}`}>
                    <Bi>{statusMessage}</Bi>
                  </span>
                </dd>
              </div>
            </dl>
            <div className={styles.syncBlock}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary} ${styles.syncBtn}`}
                disabled={syncing}
                onClick={() => void handleManualSync()}
              >
                <FaSync className={syncing ? styles.spin : undefined} aria-hidden />
                <Bi>Sync</Bi>
              </button>
              <p className={styles.lastSync}>
                <Bi>Last sync:</Bi>{' '}
                <time dateTime={lastSyncMs ? new Date(lastSyncMs).toISOString() : undefined}>
                  {formatSyncDateTime(lastSyncMs)}
                </time>
              </p>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={`${styles.iconBadge} ${styles.iconDrive}`} aria-hidden>
                🗄️
              </span>
              <div>
                <h2 className={styles.cardTitle}>Backups · النسخ الاحتياطية</h2>
                <p className={styles.cardDesc}>
                  Saved in Drive folder {DATA_FOLDER_NAME}/{BACKUP_FOLDER_NAME}. Each backup is a new
                  read-only file that the app never changes or deletes. One is also made automatically
                  every day.
                  <span dir="rtl" style={{ display: 'block', marginTop: 4 }}>
                    تُحفظ في مجلد {BACKUP_FOLDER_NAME} داخل مجلد المنظومة في الدرايف. كل نسخة ملف جديد
                    مقفل للقراءة فقط، لا تعدّله المنظومة ولا تحذفه، وتُعمل نسخة تلقائية كل يوم.
                  </span>
                </p>
              </div>
            </div>
            <div className={styles.syncBlock} style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                disabled={backupBusy}
                onClick={() => void handleCreateBackup()}
              >
                Back up now · حفظ نسخة الآن
              </button>
              <button
                type="button"
                className={styles.btn}
                disabled={backupBusy}
                onClick={() => void handleShowBackups()}
              >
                Show backups · عرض النسخ
              </button>
            </div>
            {backups && (
              <div style={{ marginTop: '0.75rem', maxHeight: 320, overflowY: 'auto' }}>
                {backups.length === 0 ? (
                  <p className={styles.cardDesc}>No backups yet · لا توجد نسخ بعد</p>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                    <tbody>
                      {backups.map((b) => (
                        <tr key={b.id} style={{ borderTop: '1px solid #e5e7eb' }}>
                          <td style={{ padding: '0.4rem' }}>
                            {formatSyncDateTime(Date.parse(b.createdTime))}
                          </td>
                          <td style={{ padding: '0.4rem' }}>{BACKUP_KIND_LABEL[b.kind]}</td>
                          <td style={{ padding: '0.4rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                            <button
                              type="button"
                              className={styles.btn}
                              disabled={backupBusy}
                              onClick={() => void handleDownloadBackup(b)}
                            >
                              Download · تنزيل
                            </button>{' '}
                            {profile?.role === 'doctor' && (
                              <button
                                type="button"
                                className={`${styles.btn} ${styles.btnPrimary}`}
                                disabled={backupBusy}
                                onClick={() => void handleRestoreBackup(b)}
                              >
                                Restore · استرجاع
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={`${styles.iconBadge} ${styles.iconApp}`} aria-hidden>
                ع
              </span>
              <div>
                <h2 className={styles.cardTitle}>Arabic labels · الترجمة العربية</h2>
                <p className={styles.cardDesc}>
                  Show an Arabic translation under every English label · إظهار الترجمة العربية تحت كل نص إنكليزي
                </p>
              </div>
            </div>
            <div className={styles.syncBlock}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={() => setArabicEnabled(!isArabicEnabled())}
              >
                {isArabicEnabled()
                  ? 'Hide Arabic translation · إخفاء الترجمة العربية'
                  : 'Show Arabic translation · إظهار الترجمة العربية'}
              </button>
            </div>
          </section>

          {profile?.role === 'doctor' && (
            <section className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={`${styles.iconBadge} ${styles.iconApp}`} aria-hidden>
                  🔑
                </span>
                <div>
                  <h2 className={styles.cardTitle}>Access codes · رموز الدخول</h2>
                  <p className={styles.cardDesc}>
                    Change the Doctor or Secretary access code · تغيير رمز دخول الطبيبة أو السكرتيرة
                  </p>
                </div>
              </div>
              <div className={styles.syncBlock} style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
                <select
                  value={codeRole}
                  onChange={(e) => setCodeRole(e.target.value as UserRole)}
                  style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ccc' }}
                >
                  <option value="secretary">Secretary — السكرتيرة</option>
                  <option value="doctor">Doctor — الطبيبة</option>
                </select>
                <input
                  type="password"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="New code / الرمز الجديد"
                  autoComplete="new-password"
                  style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ccc', flex: 1, minWidth: 160 }}
                />
                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  disabled={codeBusy}
                  onClick={() => void handleChangeCode()}
                >
                  Save · حفظ
                </button>
              </div>
            </section>
          )}

          <section className={`${styles.card} ${styles.appCard}`}>
            <div className={styles.appBar}>
              <div className={styles.appBarInfo}>
                <span className={`${styles.iconBadge} ${styles.iconApp}`} aria-hidden>
                  <img src={`${import.meta.env.BASE_URL}logo0.png`} alt="" className={styles.appLogo} />
                </span>
                <div className={styles.appBarText}>
                  <h2 className={styles.cardTitle}><Bi>Application</Bi></h2>
                  <p className={styles.appVersion}>
                    <span className={styles.appVersionLabel}><Bi>Version:</Bi></span>
                    <span className={styles.versionValue}><Bi>{versionNumber}</Bi></span>
                    {versionDate && (
                      <>
                        <span className={styles.versionSep} aria-hidden>
                          ·
                        </span>
                        <time className={styles.versionDate} dateTime={versionDate}>
                          <Bi>{versionDate}</Bi>
                        </time>
                      </>
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary} ${styles.appUpdateBtn}`}
                onClick={() => {
                  const u = (window as Window & { __medicalDataUpdateSW?: () => void })
                    .__medicalDataUpdateSW
                  if (u) u()
                  else window.location.reload()
                }}
              >
                <FaRedo className="h-3.5 w-3.5" aria-hidden />
                <Bi>Check for updates</Bi>
              </button>
            </div>
          </section>
        </div>
      </div>
      <ModalNotification
        isOpen={showNotification}
        message={notificationMessage}
        onClose={() => setShowNotification(false)}
      />
    </>
  )
}
