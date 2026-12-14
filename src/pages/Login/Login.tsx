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
import { getStoredDriveToken, ownsClinicData } from '../../services/googleDriveService'
import { DATA_FOLDER_NAME } from '../../services/storageConstants'
import { getDriveAccountEmail, isDriveAccountLinked, setStorageBackendMode } from '../../services/syncPreferences'
import { Bi } from '../../i18n/bi'
import {
  confirmMemberLink,
  getMemberLink,
  TEAM_MEMBERS_FILE,
  linkMemberFromPicked,
  type MemberRole,
} from '../../services/teamService'
import { isPickerConfigured, pickSharedClinicFiles } from '../../services/picker'

type Who = 'doctor' | MemberRole
const WHO_KEY = 'clinic_preferred_role'

/** Role chosen by the link the person opened (?role=doctor|secretary|pharmacy), remembered on this device. */
function initialWho(): Who | null {
  const param = new URLSearchParams(window.location.search).get('role')
  if (param === 'doctor' || param === 'secretary' || param === 'pharmacy') {
    localStorage.setItem(WHO_KEY, param)
    return param
  }
  const saved = localStorage.getItem(WHO_KEY)
  return saved === 'doctor' || saved === 'secretary' || saved === 'pharmacy' ? saved : null
}

const WHO_LABEL: Record<Who, string> = {
  doctor: '🩺 Doctor · الطبيبة',
  secretary: '🗂️ Secretary · السكرتيرة',
  pharmacy: '💊 Pharmacy · الصيدلية',
}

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
  const [who, setWho] = useState<Who | null>(initialWho)
  const [linking, setLinking] = useState(false)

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

  // The account decides the role: the doctor's own Drive holds the clinic files, and a
  // linked team member has a saved link. Only a brand-new account sees the role choice.
  const [detecting, setDetecting] = useState(false)
  useEffect(() => {
    if (!googleUser || !isDriveReadyForUser(googleUser.email)) return
    const link = getMemberLink(googleUser.email)
    if (link) {
      setWho(link.role)
      return
    }
    // A member link (?role=secretary|pharmacy) is an explicit choice: show the member screen.
    const param = new URLSearchParams(window.location.search).get('role')
    if (param === 'secretary' || param === 'pharmacy') return
    let cancelled = false
    setDetecting(true)
    // Only the doctor's Drive holds the team list (an older test may have left a patients
    // file in another account, so that file alone does not prove who is signing in).
    void ownsClinicData([TEAM_MEMBERS_FILE])
      .then((isDoctor) => {
        if (cancelled) return
        if (!isDoctor) {
          // A remembered 'doctor' choice from another account on this device does not apply here.
          if (param !== 'doctor') setWho((w) => (w === 'doctor' ? null : w))
          return
        }
        localStorage.setItem(WHO_KEY, 'doctor')
        setWho('doctor')
      })
      .finally(() => !cancelled && setDetecting(false))
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [googleUser])

  // A team member who already linked this device goes straight in.
  useEffect(() => {
    if (!googleUser || !isDriveReadyForUser(googleUser.email)) return
    if (who !== 'secretary' && who !== 'pharmacy') return
    const link = getMemberLink(googleUser.email)
    if (!link) return
    let cancelled = false
    setLinking(true)
    void confirmMemberLink(link)
      .then((ok) => {
        if (cancelled) return
        if (ok) {
          markPasswordVerified(googleUser.uid, ok.role, 'team')
          finishLogin()
        }
      })
      .finally(() => !cancelled && setLinking(false))
    return () => {
      cancelled = true
    }
  }, [googleUser, who, finishLogin])

  const chooseWho = (w: Who) => {
    localStorage.setItem(WHO_KEY, w)
    setWho(w)
  }

  const handleLinkClinic = async () => {
    if (!googleUser) return
    if (!isPickerConfigured()) {
      showError('ربط حسابات الفريق غير مفعّل بعد (مفتاح Google Picker غير مضاف).')
      return
    }
    setLinking(true)
    try {
      const picked = await pickSharedClinicFiles()
      if (picked.length === 0) return
      const link = await linkMemberFromPicked(googleUser.email, picked)
      markPasswordVerified(googleUser.uid, link.role, 'team')
      setPendingNavigate(true)
      showSuccess(
        link.role === 'secretary'
          ? 'تم ربط حساب السكرتيرة بالعيادة'
          : 'تم ربط حساب الصيدلية بالعيادة',
      )
    } catch (err) {
      console.error(err)
      showError(err instanceof Error ? err.message : String(err))
    } finally {
      setLinking(false)
    }
  }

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

          {currentStep === 2 && googleUser && detecting && (
            <p className={styles.driveHint}>…</p>
          )}

          {currentStep === 2 && googleUser && !detecting && !who && (
            <>
              <h2 className={styles.stepTitle}>Step 2 — Who are you? · من أنت؟</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.75rem' }}>
                {(['doctor', 'secretary', 'pharmacy'] as Who[]).map((w) => (
                  <button key={w} type="button" className={styles.driveButton} onClick={() => chooseWho(w)}>
                    {WHO_LABEL[w]}
                  </button>
                ))}
              </div>
              <button type="button" className={styles.backLink} onClick={() => void handleBackToStep1()}>
                ← Other Google account · حساب آخر
              </button>
            </>
          )}

          {currentStep === 2 && googleUser && !detecting && (who === 'secretary' || who === 'pharmacy') && (
            <>
              <h2 className={styles.stepTitle}>{WHO_LABEL[who]}</h2>
              <p className={styles.driveHint} dir="rtl">
                مرحباً <strong>{googleUser.email}</strong>. في أول دخول على هذا الجهاز اضغط «ربط بالعيادة»
                واختر ملفات العيادة التي شاركتها الدكتورة معك (أسماؤها تبدأ بـ <strong>team_</strong>)،
                ثم اضغط Select. لا يُحفظ أي شيء في درايفك؛ كل البيانات في درايف الدكتورة.
              </p>
              <button
                type="button"
                className={styles.driveButton}
                disabled={linking}
                onClick={() => void handleLinkClinic()}
              >
                {linking ? '…' : '🔗 Link to clinic · ربط بالعيادة'}
              </button>
              <button type="button" className={styles.backLink} onClick={() => setWho(null)}>
                ← Change role · تغيير الصفة
              </button>
              <button type="button" className={styles.backLink} onClick={() => void handleBackToStep1()}>
                ← Other Google account · حساب آخر
              </button>
            </>
          )}

          {currentStep === 2 && googleUser && !detecting && who === 'doctor' && (
            <>
              <h2 className={styles.stepTitle}>Step 2 — Doctor · الطبيبة</h2>
              <p className={styles.driveHint} dir="rtl">
                في أول دخول، الرمز الذي تكتبه يصبح رمز دخول الطبيبة.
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
              <button type="button" className={styles.backLink} onClick={() => setWho(null)}>
                ← Change role · تغيير الصفة
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
