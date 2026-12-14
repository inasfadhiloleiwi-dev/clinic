
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type GeneralLifestyleHabitsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function GeneralLifestyleHabits({ values, onFieldChange, expandedSections, toggleSection }: GeneralLifestyleHabitsProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'showeringHabits') {
      val = raw.replace(/\D/g, '') // digits only for showering frequency
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('lifestyleHabits')}
        aria-expanded={expandedSections.lifestyleHabits}
      >
        <span><Bi>8. General Lifestyle Habits</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.lifestyleHabits ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.lifestyleHabits ? styles.expanded : ''}`}>
        {/* Physical Activity */}
        <div className={styles.questionSeparator}><Bi>Physical Activity</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How often do you engage in at least 30 minutes of walking or other physical activity?</Bi></label>
            <select
              className={styles.select}
              value={values['physicalActivity'] || ''}
              onChange={(e) => onFieldChange('physicalActivity', e.target.value)}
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
        <div className={styles.questionSeparator}><Bi>Smoking</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you smoke?</Bi></label>
            <select
              className={styles.select}
              value={values['smoking'] || ''}
              onChange={(e) => onFieldChange('smoking', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {/* Bedtime Routine */}
        <div className={styles.questionSeparator}><Bi>Bedtime Routine</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you usually sleep early or late?</Bi></label>
            <select
              className={styles.select}
              value={values['bedtimeRoutine'] || ''}
              onChange={(e) => onFieldChange('bedtimeRoutine', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Early">{opt("Early")}</option>
              <option value="Late">{opt("Late")}</option>
            </select>
          </div>
        </div>

        {/* Smartphone Usage */}
        <div className={styles.questionSeparator}><Bi>Smartphone Usage</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many hours per day do you use your smartphone?</Bi></label>
            <select
              className={styles.select}
              value={values['smartphoneUsage'] || ''}
              onChange={(e) => onFieldChange('smartphoneUsage', e.target.value)}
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
        <div className={styles.questionSeparator}><Bi>Showering Habits</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many times do you shower weekly?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['showeringHabits'] || ''}
              onChange={(e) => handleChange('showeringHabits', e.target.value)}
              placeholder="Enter number of times..."
              lang="auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
