import styles from './HusbandFields.module.css'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type SexualHealthProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function SexualHealth({ values, onFieldChange }: SexualHealthProps) {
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
      
      {/* Sexual Activity */}
      <div className={styles.questionSeparator}><Bi>Sexual Activity:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many times do you have sexual intercourse weekly?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_sexualIntercourseWeekly'] || ''}
            onChange={(e) => handleChange('husband_sexualIntercourseWeekly', e.target.value)}
            placeholder="Enter number of times..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you practice coitus interruptus?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_coitusInterruptus'] || ''}
            onChange={(e) => onFieldChange('husband_coitusInterruptus', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you engage in anal sex?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_analSex'] || ''}
            onChange={(e) => onFieldChange('husband_analSex', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you engage in continuous sex without washing?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_continuousSexWithoutWashing'] || ''}
            onChange={(e) => onFieldChange('husband_continuousSexWithoutWashing', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you have multiple sexual relationships?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_multipleSexualRelationships'] || ''}
            onChange={(e) => onFieldChange('husband_multipleSexualRelationships', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you have unacceptable sexual orientations (e.g., homosexuality)?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_unacceptableSexualOrientations'] || ''}
            onChange={(e) => onFieldChange('husband_unacceptableSexualOrientations', e.target.value)}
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
