import { useState } from 'react'
import { FaSync } from 'react-icons/fa'
import styles from './HeaderNavigation.module.css'
import { useAuthProfile } from '../../context/AuthContext'
import { useSync } from '../../context/SyncContext'
import { Bi } from '../../i18n/bi'
import { attr } from '../../i18n/translate'

type HeaderNavigationProps = {
  pageTitle: string
  onBack?: () => void
  showBackButton?: boolean
  onOpenProfile?: () => void
  isProfileActive?: boolean
}

export default function HeaderNavigation({
  pageTitle,
  onOpenProfile,
  isProfileActive = false,
}: HeaderNavigationProps) {
  const { profile } = useAuthProfile()
  const { status, triggerSync } = useSync()
  const [syncBusy, setSyncBusy] = useState(false)

  const isSyncing = syncBusy || status === 'syncing'

  const handleSync = async () => {
    setSyncBusy(true)
    try {
      await triggerSync()
    } finally {
      setSyncBusy(false)
    }
  }

  const syncButtonClass = [
    styles.syncButton,
    isSyncing ? styles.syncButtonActive : '',
    status === 'error' || status === 'offline' || status === 'drive_disconnected'
      ? styles.syncButtonWarning
      : '',
    status === 'synced' ? styles.syncButtonSuccess : '',
  ]
    .filter(Boolean)
    .join(' ')

  const profileInitials = profile
    ? profile.displayName
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : ''

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <h1 className={styles.pageTitle}><Bi>{pageTitle}</Bi></h1>
        </div>

        <div className={styles.rightSection}>
          {profile && (
            <span
              title="Signed in as · الدخول بصفة"
              style={{
                display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.15,
                padding: '0.3rem 0.8rem', borderRadius: 999, fontWeight: 700, fontSize: '0.85rem',
                color: '#fff', whiteSpace: 'nowrap',
                background: profile.role === 'doctor' ? '#0f766e' : profile.role === 'pharmacy' ? '#1d4ed8' : '#b45309',
                border: '2px solid rgba(255,255,255,0.6)',
              }}
            >
              <span>{profile.role === 'doctor' ? '🩺 Doctor' : profile.role === 'pharmacy' ? '💊 Pharmacy' : '🗂️ Secretary'}</span>
              <span style={{ fontSize: '0.8em' }}>{profile.role === 'doctor' ? 'الطبيبة' : profile.role === 'pharmacy' ? 'الصيدلية' : 'السكرتيرة'}</span>
            </span>
          )}
          <button
            type="button"
            className={syncButtonClass}
            onClick={() => void handleSync()}
            aria-label={isSyncing ? 'Syncing' : 'Sync now'}
            title={attr(isSyncing ? 'Syncing…' : 'Sync now')}
          >
            <FaSync
              className={`${styles.syncIcon} ${isSyncing ? styles.syncIconSpin : ''}`}
              aria-hidden
            />
            <span className={styles.syncLabel}><Bi>{isSyncing ? 'Syncing…' : 'Sync'}</Bi></span>
          </button>

          {profile && onOpenProfile && (
            <button
              type="button"
              className={`${styles.profileButton} ${isProfileActive ? styles.profileButtonActive : ''}`}
              onClick={onOpenProfile}
              aria-label="Open profile"
              title={attr("Profile")}
            >
              {profile.photoURL ? (
                <img
                  src={profile.photoURL}
                  alt=""
                  className={styles.profileAvatar}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className={styles.profileAvatarFallback} aria-hidden>
                  <Bi>{profileInitials}</Bi>
                </span>
              )}
              <span className={styles.profileName}><Bi>{profile.displayName}</Bi></span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
