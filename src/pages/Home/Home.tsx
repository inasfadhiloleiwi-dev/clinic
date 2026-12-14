import styles from './Home.module.css'
import appVersionRaw from '../../app-version.txt?raw'
import { Bi } from '../../i18n/bi'

const appVersion = appVersionRaw.trim()

export default function Home() {
  return (
    <div className={styles.content} dir="rtl">
      <div className={styles.home}>
        <div className={styles.doctorCard}>
          <div className={styles.cardHero}>
            <div className={styles.logoCircle}>
              <img src={`${import.meta.env.BASE_URL}logo0.png`} alt="logo" className={styles.cardLogo} />
            </div>
            <h2 className={styles.appTitle}><Bi>Medical Data Management</Bi></h2>
            <p className={styles.appVersion}>
              <Bi>App version:</Bi>{' '} <span><Bi>{appVersion}</Bi></span>
            </p>
          </div>

          <div className={styles.cardDetails}>
            <div className={styles.doctorHeader}>
              <div className={styles.doctorTitle}>الدكتورة الإختصاص</div>
              <div className={styles.doctorName}>إيناس فاضل عليوي</div>
            </div>
          </div>

          <div className={styles.specialties}>
            <h3 className={styles.specialtiesTitle}>التخصصات والمؤهلات:</h3>
            <ul className={styles.specialtiesList}>
              <li>نسائية (صحة الأم و الطفل وفحص الجنين)</li>
              <li>باطنية</li>
              <li>جلدية</li>
              <li>طب كبار السن</li>
              <li>بكالوريوس طب وجراحة عامة M.B.Ch.B</li>
              <li>شهادة البورد العراقي (دكتوراة) في طب الأسرة F.A.B.M.S(F.M)</li>
            </ul>
          </div>

          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>رقم الهاتف:</span>
              <span className={styles.contactValue}>07827310003</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>العنوان:</span>
              <span className={styles.contactValue}>
                النجف الأشرف - حي ميسان - تقاطع شارع البوريات - مجاور صيدلية الدكتور يحيى ابراهيم يحيى
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
