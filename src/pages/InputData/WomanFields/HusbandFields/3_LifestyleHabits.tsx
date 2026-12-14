import styles from './HusbandFields.module.css'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type LifestyleHabitsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function LifestyleHabits({ values, onFieldChange }: LifestyleHabitsProps) {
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
      
      {/* Physical Activity */}
      <div className={styles.questionSeparator}><Bi>Physical Activity:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How often do you engage in at least 30 minutes of walking or other physical activity?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_physicalActivity'] || ''}
            onChange={(e) => onFieldChange('husband_physicalActivity', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Daily">{opt("Daily")}</option>
            <option value="3-5 times per week">{opt("3-5 times per week")}</option>
            <option value="1-2 times per week">{opt("1-2 times per week")}</option>
            <option value="Rarely">{opt("Rarely")}</option>
          </select>
        </div>
      </div>

      {/* Smoking */}
      <div className={styles.questionSeparator}><Bi>Smoking:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you smoke?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_smoking'] || ''}
            onChange={(e) => onFieldChange('husband_smoking', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
      </div>

      {/* Bedtime Routine */}
      <div className={styles.questionSeparator}><Bi>Bedtime Routine:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you usually sleep early or late?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_bedtimeRoutine'] || ''}
            onChange={(e) => onFieldChange('husband_bedtimeRoutine', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Early">{opt("Early")}</option>
            <option value="Late">{opt("Late")}</option>
          </select>
        </div>
      </div>

      {/* Smartphone Usage */}
      <div className={styles.questionSeparator}><Bi>Smartphone Usage:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many hours per day do you use your smartphone?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_smartphoneUsage'] || ''}
            onChange={(e) => onFieldChange('husband_smartphoneUsage', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="< 2 hours">{opt("< 2 hours")}</option>
            <option value="2-4 hours">{opt("2-4 hours")}</option>
            <option value="5-8 hours">{opt("5-8 hours")}</option>
            <option value="> 8 hours">{opt("> 8 hours")}</option>
          </select>
        </div>
      </div>

      {/* Showering Habits */}
      <div className={styles.questionSeparator}><Bi>Showering Habits:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many times do you shower weekly?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_showeringHabits'] || ''}
            onChange={(e) => handleChange('husband_showeringHabits', e.target.value)}
            placeholder="Enter number of times..."
            lang="auto"
          />
        </div>
      </div>
    </div>
  )
}
