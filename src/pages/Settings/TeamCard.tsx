import { useEffect, useState } from 'react'
import styles from './Settings.module.css'
import {
  addTeamMember,
  findDoctorTeam,
  readMembers,
  removeTeamMember,
  type MemberRole,
  type TeamMember,
} from '../../services/teamService'

const ROLE_LABEL: Record<MemberRole, string> = {
  secretary: '🗂️ Secretary · السكرتيرة',
  pharmacy: '💊 Pharmacy · الصيدلية',
}

function appLink(role: string): string {
  return `${window.location.origin}${import.meta.env.BASE_URL}?role=${role}`
}

type Props = { doctorEmail: string; notify: (message: string) => void }

/** Doctor only: add or remove the secretary / pharmacy Gmail accounts. */
export default function TeamCard({ doctorEmail, notify }: Props) {
  const [members, setMembers] = useState<TeamMember[] | null>(null)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<MemberRole>('secretary')
  const [busy, setBusy] = useState(false)

  const refresh = async () => {
    const team = await findDoctorTeam()
    setMembers(team ? (await readMembers(team.members)).members : [])
  }

  useEffect(() => {
    void refresh().catch((e) => {
      console.error(e)
      setMembers([])
    })
  }, [])

  const handleAdd = async () => {
    setBusy(true)
    try {
      await addTeamMember(doctorEmail, email, role)
      setEmail('')
      await refresh()
      notify('تمت الإضافة. وصلته رسالة من Google Drive بالمشاركة، وعليه فتح رابطه وتسجيل الدخول ثم «ربط بالعيادة».')
    } catch (e) {
      console.error(e)
      notify(
        e instanceof Error && e.message === 'invalid email'
          ? 'اكتب عنوان Gmail صحيحاً'
          : 'فشلت الإضافة. تأكد من الاتصال بالإنترنت.',
      )
    } finally {
      setBusy(false)
    }
  }

  const handleRemove = async (m: TeamMember) => {
    if (!window.confirm(`إيقاف وصول ${m.email} إلى ملفات العيادة؟`)) return
    setBusy(true)
    try {
      await removeTeamMember(doctorEmail, m.email)
      await refresh()
      notify('تم إيقاف وصوله إلى ملفات العيادة.')
    } catch (e) {
      console.error(e)
      notify('فشل الإيقاف. حاول مرة أخرى.')
    } finally {
      setBusy(false)
    }
  }

  const copy = (text: string) => {
    void navigator.clipboard?.writeText(text).then(() => notify('تم نسخ الرابط'))
  }

  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={`${styles.iconBadge} ${styles.iconApp}`} aria-hidden>
          👥
        </span>
        <div>
          <h2 className={styles.cardTitle}>Clinic team · فريق العيادة</h2>
          <p className={styles.cardDesc}>
            Each person signs in with their own Gmail. All data stays in your Drive; they only get the
            shared files they need.
            <span dir="rtl" style={{ display: 'block', marginTop: 4 }}>
              كل شخص يدخل بحساب Gmail الخاص به. كل البيانات تبقى في درايفك، والسكرتيرة ترى قسم الاستقبال
              فقط، والصيدلية ترى قائمة الأدوية فقط. أضف حساباتهم أيضاً في Google Cloud ضمن Test users.
            </span>
          </p>
        </div>
      </div>

      <div className={styles.syncBlock} style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as MemberRole)}
          style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ccc' }}
        >
          <option value="secretary">Secretary — السكرتيرة</option>
          <option value="pharmacy">Pharmacy — الصيدلية</option>
        </select>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@gmail.com"
          dir="ltr"
          style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ccc', flex: 1, minWidth: 200 }}
        />
        <button
          type="button"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={busy || !email.trim()}
          onClick={() => void handleAdd()}
        >
          Add · إضافة
        </button>
      </div>

      <div style={{ marginTop: '0.75rem' }}>
        {members === null ? (
          <p className={styles.cardDesc}>…</p>
        ) : members.length === 0 ? (
          <p className={styles.cardDesc}>No team members yet · لا يوجد أعضاء بعد</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <tbody>
              {members.map((m) => (
                <tr key={m.email} style={{ borderTop: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '0.4rem' }} dir="ltr">{m.email}</td>
                  <td style={{ padding: '0.4rem' }}>{ROLE_LABEL[m.role]}</td>
                  <td style={{ padding: '0.4rem', textAlign: 'right' }}>
                    <button type="button" className={styles.btn} disabled={busy} onClick={() => void handleRemove(m)}>
                      Remove · إيقاف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>
        <strong>Links · الروابط</strong>
        {(['doctor', 'secretary', 'pharmacy'] as const).map((r) => (
          <div key={r} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: 4, flexWrap: 'wrap' }}>
            <span style={{ minWidth: 150 }}>
              {r === 'doctor' ? '🩺 الطبيبة' : r === 'secretary' ? '🗂️ السكرتيرة' : '💊 الصيدلية'}
            </span>
            <code dir="ltr" style={{ flex: 1, minWidth: 220, wordBreak: 'break-all' }}>{appLink(r)}</code>
            <button type="button" className={styles.btn} onClick={() => copy(appLink(r))}>
              Copy · نسخ
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
