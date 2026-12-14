import { useEffect, useRef, useState } from 'react'
import Spinner from '../Spinner/Spinner'
import styles from './PortalList.module.css'
import type { UserRole } from '../../lib/auth'
import { Bi } from '../../i18n/bi'

export type PortalUser = {
  displayName: string
  email: string
  photoURL: string | null
}

type PortalListProps = {
  user: PortalUser
  loading?: boolean
  onPortalSubmit: (role: UserRole, code: string) => void | Promise<void>
  onBack: () => void
}

const PORTALS: {
  role: UserRole
  title: string
  subtitle: string
  icon: string
  paramKey: string
}[] = [
  {
    role: 'doctor',
    title: 'Doctor',
    subtitle: 'الدكتورة',
    icon: '👩‍⚕️',
    paramKey: '',
  },
  {
    role: 'secretary',
    title: 'Secretary',
    subtitle: 'السكرتيرة',
    icon: '📋',
    paramKey: '',
  },
]

export default function PortalList({
  user,
  loading = false,
  onPortalSubmit,
  onBack,
}: PortalListProps) {
  const [listOpen, setListOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const selectRef = useRef<HTMLDivElement>(null)

  const initials = user.displayName
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const selectedPortal = PORTALS.find((p) => p.role === selectedRole)

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role)
    setPassword('')
    setShowPassword(false)
    setListOpen(false)
  }

  const handleSubmit = () => {
    if (!selectedRole) return
    void onPortalSubmit(selectedRole, password)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && selectedRole && password.trim()) {
      handleSubmit()
    }
  }

  const toggleList = () => {
    setListOpen((open) => !open)
  }

  useEffect(() => {
    if (!listOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setListOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [listOpen])

  return (
    <div className={styles.portal}>
      <header className={styles.userHeader}>
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt=""
            className={styles.avatar}
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className={styles.avatarFallback}><Bi>{initials}</Bi></span>
        )}
        <div className={styles.userText}>
          <span className={styles.userName}><Bi>{user.displayName}</Bi></span>
          <span className={styles.userEmail}><Bi>{user.email}</Bi></span>
        </div>
      </header>

      <div className={styles.listWindow}>
        <div ref={selectRef} className={styles.selectWrap}>
          <button
            type="button"
            className={`${styles.listBar} ${listOpen ? styles.listBarOpen : ''}`}
            onClick={toggleList}
            aria-expanded={listOpen}
            aria-haspopup="listbox"
          >
            <span className={styles.listBarLabel}><Bi>Role</Bi></span>
            <span className={styles.listBarValue}>
              <Bi>{selectedPortal
                ? `${selectedPortal.title} — ${selectedPortal.subtitle}`
                : 'Select your role…'}</Bi>
            </span>
            <span className={styles.listBarChevron} aria-hidden>
              <Bi>{listOpen ? '▲' : '▼'}</Bi>
            </span>
          </button>

          {listOpen && (
            <ul className={styles.dropdown} role="listbox" aria-label="Select portal">
              {PORTALS.map((portal) => {
                const isSelected = selectedRole === portal.role
                return (
                  <li key={portal.role} className={styles.listItem}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`${styles.listRow} ${isSelected ? styles.listRowActive : ''}`}
                      onClick={() => handleSelectRole(portal.role)}
                    >
                      <span className={styles.portalIcon} aria-hidden>
                        {portal.icon}
                      </span>
                      <span className={styles.portalLabels}>
                        <span className={styles.portalName}><Bi>{portal.title}</Bi></span>
                        <span className={styles.portalNameAr}><Bi>{portal.subtitle}</Bi></span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {selectedRole && (
          <div className={styles.passwordBar}>
            <div className={styles.passwordWrap}>
              <input
                type={showPassword ? 'text' : 'password'}
                className={styles.passwordInput}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                autoFocus
                aria-label="Enter password"
              />
              {password.length > 0 && (
                <button
                  type="button"
                  className={styles.eyeButton}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  tabIndex={0}
                >
                  {showPassword ? (
                    <svg
                      className={styles.eyeIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      className={styles.eyeIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        className={styles.enterButton}
        onClick={handleSubmit}
        disabled={loading || !selectedRole || !password.trim()}
      >
        {loading ? (
          <>
            <Spinner size="sm" variant="light" inline label="Checking password" />
            Checking…
          </>
        ) : (
          'Enter password'
        )}
      </button>

      <button type="button" className={styles.backButton} onClick={onBack} disabled={loading}>
        <Bi>Back to Gmail</Bi>
      </button>
    </div>
  )
}
