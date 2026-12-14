import { useState } from 'react'
import styles from './Profile.module.css'
import Confirmation from '../../components/ModalConfirmation/ModalConfirmation'
import Spinner from '../../components/Spinner/Spinner'
import { useAuthProfile } from '../../context/AuthContext'
import { getRoleLabelAr, signOut } from '../../lib/auth'
import { Bi } from '../../i18n/bi'

type ProfileProps = {
  onLogout: () => void
}

export default function Profile({ onLogout }: ProfileProps) {
  const { profile, loading } = useAuthProfile()
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false)

  const handleConfirmSignOut = async () => {
    setShowSignOutConfirm(false)
    await signOut()
    onLogout()
  }

  if (loading) {
    return (
      <div className={styles.wrapper} dir="ltr">
        <Spinner centered message="Loading profile…" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className={styles.wrapper} dir="ltr">
        <p className={styles.empty}><Bi>No profile loaded. Please sign in again.</Bi></p>
      </div>
    )
  }

  const initials = profile.displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className={styles.wrapper} dir="ltr">
      <Confirmation
        open={showSignOutConfirm}
        title="تأكيد تسجيل الخروج"
        message="هل تريد تسجيل الخروج من الحساب؟"
        confirmLabel="نعم"
        cancelLabel="لا"
        onConfirm={handleConfirmSignOut}
        onCancel={() => setShowSignOutConfirm(false)}
      />

      <div className={styles.card}>
        <div className={styles.avatarWrap}>
          {profile.photoURL ? (
            <img
              src={profile.photoURL}
              alt={profile.displayName}
              className={styles.avatar}
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className={styles.avatarFallback} aria-hidden>
              <Bi>{initials}</Bi>
            </div>
          )}
        </div>

        <h2 className={styles.name}><Bi>{profile.displayName}</Bi></h2>
        <p className={styles.email}><Bi>{profile.email}</Bi></p>

        <div className={styles.meta}>
          <span className={styles.metaLabel}><Bi>Role</Bi></span>
          <span className={styles.metaValue}>
            <Bi>{profile.roleLabel}</Bi> — {getRoleLabelAr(profile.role)}
          </span>
        </div>

        <div className={styles.meta}>
          <span className={styles.metaLabel}><Bi>Account</Bi></span>
          <span className={styles.metaValue}><Bi>Google Gmail</Bi></span>
        </div>

        <button
          type="button"
          className={styles.signOutButton}
          onClick={() => setShowSignOutConfirm(true)}
        >
          <Bi>Sign out</Bi>
        </button>
      </div>
    </div>
  )
}
