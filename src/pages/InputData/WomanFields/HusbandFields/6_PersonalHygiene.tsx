import styles from './HusbandFields.module.css'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type PersonalHygieneProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function PersonalHygiene({ values, onFieldChange }: PersonalHygieneProps) {
  const handleChange = (key: string, raw: string, kind: string = 'digits') => {
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'letters') {
      val = raw.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '')
    } else if (kind === 'alnum') {
      val = raw.replace(/[^a-zA-Z0-9\u0600-\u06FF\s-]/g, '')
    } else if (kind === 'money') {
      val = raw.replace(/[^0-9.]/g, '')
    } else if (kind === 'date') {
      val = raw.replace(/[^0-9-/]/g, '')
    } else if (kind === 'text') {
      val = raw
    } else if (kind === 'checkbox') {
      val = raw === 'true' ? 'false' : 'true'
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      
      {/* Underwear Hygiene */}
      <div className={styles.questionSeparator}><Bi>Underwear Hygiene:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many times do you change underwear weekly?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_underwearChangeWeekly'] || ''}
            onChange={(e) => handleChange('husband_underwearChangeWeekly', e.target.value)}
            placeholder="Enter number of times..."
            lang="auto"
          />
        </div>
      </div>

      {/* Sensitive Area Cleaning Practices */}
      <div className={styles.questionSeparator}><Bi>Sensitive Area Cleaning Practices:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you engage in improper cleaning behaviors?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_improperCleaningBehaviors'] || ''}
            onChange={(e) => onFieldChange('husband_improperCleaningBehaviors', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
      </div>
    </div>
  )
}
