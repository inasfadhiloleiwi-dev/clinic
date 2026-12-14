import { useCallback, useEffect, useState } from 'react'
import styles from './Login.module.css'
import ModalNotification from '../../components/modalNotification/ModalNotification'
import PortalList from '../../components/PortalList/PortalList'
import GoogleLogin from '../../components/Login'
import {
  clearPasswordVerified,
  isPasswordVerified,
  markPasswordVerified,
  signOut,
  subscribeToAuth,
  verifyOrCreateRoleCode,
  type AppUser,
  type UserRole,
} from '../../lib/auth'
import { formatGoogleOAuthError } from '../../lib/googleOAuthHelp'
import { getStoredDriveToken } from '../../services/googleDriveService'
import { DATA_FOLDER_NAME } from '../../services/storageConstants'
import { getDriveAccountEmail, isDriveAccountLinked, setStorageBackendMode } from '../../services/syncPreferences'
import { Bi } from '../../i18n/bi'

type LoginProps = {
  onSuccess: () => void
}

function isDriveReadyForUser(email: string): boolean {
  const linked = getDriveAccountEmail()
  return (
    isDriveAccountLinked() &&
    Boolean(getStoredDriveToken()) &&
    linked?.toLowerCase() === email.trim().toLowerCase()
  )
}

export default function Login({ onSuccess }: LoginProps) {
  const [googleUser, setGoogleUser] = useState<AppUser | null>(null)
  const [portalLoading, setPortalLoading] = useState(false)
  const [notification, setNotification] = useState({
    isOpen: false,
    message: '',
    type: 'error' as 'error' | 'success' | 'warning',
  })
  const [pendingNavigate, setPendingNavigate] = useState(false)

  // Google sign-in is valid only while this browser session still holds a Drive token.
  const signedIn = Boolean(googleUser && isDriveReadyForUser(googleUser.email))
  const currentStep = signedIn ? 2 : 1

  const finishLogin = useCallback(() => {
    onSuccess()
  }, [onSuccess])

  useEffect(() => {
    return subscribeToAuth((user) => {
      if (user && isPasswordVerified(user.uid) && isDriveReadyForUser(user.email)) {
        finishLogin()
        return
      }
      setGoogleUser(user)
    })
  }, [finishLogin])

  const showError = (message: string) => {
    setPendingNavigate(false)
    setNotification({ isOpen: true, message, type: 'error' })
  }

  const showSuccess = (message: string) => {
    setNotification({ isOpen: true, message, type: 'success' })
  }

  const closeNotification = () => {
    setNotification((prev) => ({ ...prev, isOpen: false }))
    if (pendingNavigate) {
      setPendingNavigate(false)
      finishLogin()
    }
  }

  const handleGoogleSuccess = (user: AppUser) => {
    setStorageBackendMode('google_drive')
    clearPasswordVerified()
    setGoogleUser(user)
  }

  const handlePortalSubmit = async (role: UserRole, code: string) => {
    if (!googleUser) return
    if (code.trim().length < 4) {
      showError('رمز الدخول يجب أن يكون 4 أحرف أو أرقام على الأقل')
      return
    }
    setPortalLoading(true)
    try {
      const result = await verifyOrCreateRoleCode(role, code)
      if (result === 'wrong') {
        showError('رمز الدخول خطأ')
        return
      }
      markPasswordVerified(googleUser.uid, role, role)
      setPendingNavigate(true)
      showSuccess(
        result === 'created'
          ? 'تم حفظ رمز الدخول لأول مرة. استخدم نفس الرمز في المرات القادمة.'
          : 'تسجيل الدخول صحيح',
      )
    } catch (err) {
      console.error(err)
      showError(formatGoogleOAuthError(err instanceof Error ? err.message : String(err)))
    } finally {
      setPortalLoading(false)
    }
  }

  const handleBackToStep1 = async () => {
    await signOut()
    setGoogleUser(null)
  }

  return (
    <div className={styles.page} dir="ltr">
      <ModalNotification
        isOpen={notification.isOpen}
        message={notification.message}
        type={notification.type}
        onClose={closeNotification}
        duration={notification.type === 'success' ? 2500 : 3500}
      />

      <div className={styles.card}>
        <header className={styles.cardHeader}>
          <img src={`${import.meta.env.BASE_URL}logo0.png`} alt="Dr. INAS Clinic" className={styles.logo} />
          <div className={styles.headerText}>
            <h1 className={styles.clinicName}><Bi>Dr.INAS CLINIC</Bi></h1>
            <p className={styles.systemName}><Bi>Medical Data Management System</Bi></p>
          </div>
        </header>

        <div className={styles.divider} />

        <div className={styles.stepper} aria-label="Login steps">
          <div className={styles.stepItem}>
            <div
              className={`${styles.stepCircle} ${styles.stepCircleActive} ${currentStep > 1 ? styles.stepCircleDone : ''}`}
            >
              {currentStep > 1 ? '✓' : '1'}
            </div>
            <span className={styles.stepLabel}><Bi>Google Drive</Bi></span>
          </div>
          <div className={`${styles.stepLine} ${currentStep > 1 ? styles.stepLineActive : ''}`} />
          <div className={styles.stepItem}>
            <div className={`${styles.stepCircle} ${currentStep >= 2 ? styles.stepCircleActive : ''}`}>
              2
            </div>
            <span className={styles.stepLabel}><Bi>Role</Bi></span>
          </div>
        </div>

        <div className={styles.cardBody}>
          {currentStep === 1 && (
            <>
              <h2 className={styles.stepTitle}><Bi>Step 1 — Sign in with Google</Bi></h2>
              <p className={styles.driveHint} dir="rtl">
                سجّل الدخول بحساب Gmail الخاص بالعيادة ووافق على صلاحية Google Drive. ستُحفظ البيانات في
                مجلد <strong>{DATA_FOLDER_NAME}</strong> داخل درايفك فقط.
              </p>
              <GoogleLogin onSuccess={handleGoogleSuccess} onError={showError} />
            </>
          )}

          {currentStep === 2 && googleUser && (
            <>
              <h2 className={styles.stepTitle}><Bi>Step 2 — Doctor or Secretary</Bi></h2>
              <p className={styles.driveHint} dir="rtl">
                في أول دخول لكل صفة، الرمز الذي تكتبه يصبح رمز الدخول الخاص بها.
              </p>
              <PortalList
                user={{
                  displayName: googleUser.displayName,
                  email: googleUser.email,
                  photoURL: googleUser.photoURL,
                }}
                loading={portalLoading}
                onPortalSubmit={handlePortalSubmit}
                onBack={handleBackToStep1}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
