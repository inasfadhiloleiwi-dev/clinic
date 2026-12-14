
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type SleepAndDailyRoutineProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const SLEEP_FIELDS = [
  { key: 'totalSleepHoursDaily', label: 'How many hours does the child sleep daily?', kind: 'digits', unit: 'hours' },
  { key: 'daytimeSleepHours', label: 'Daytime sleep hours', kind: 'digits', unit: 'hours' },
  { key: 'nighttimeSleepHours', label: 'Nighttime sleep hours', kind: 'digits', unit: 'hours' },
  { key: 'bedtime', label: 'What time is the child\'s bedtime?', kind: 'time' },
  { key: 'bedwets', label: 'Does the child bedwet?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'bedwettingFrequencyWeekly', label: 'If yes, how many times weekly?', kind: 'digits' },
]

export default function SleepAndDailyRoutine({ values, onFieldChange, isExpanded, onToggle }: SleepAndDailyRoutineProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = SLEEP_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'time') {
      val = raw
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <span><Bi>3. Sleep and Daily Routine</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* Total Sleep Hours Daily */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SLEEP_FIELDS[0].label}</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[SLEEP_FIELDS[0].key] || ''}
                onChange={(e) => handleChange(SLEEP_FIELDS[0].key, e.target.value)}
                placeholder="Enter hours..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>{SLEEP_FIELDS[0].unit}</Bi></span>
            </div>
          </div>

          {/* Daytime Sleep Hours */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SLEEP_FIELDS[1].label}</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[SLEEP_FIELDS[1].key] || ''}
                onChange={(e) => handleChange(SLEEP_FIELDS[1].key, e.target.value)}
                placeholder="Enter hours..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>{SLEEP_FIELDS[1].unit}</Bi></span>
            </div>
          </div>

          {/* Nighttime Sleep Hours */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SLEEP_FIELDS[2].label}</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[SLEEP_FIELDS[2].key] || ''}
                onChange={(e) => handleChange(SLEEP_FIELDS[2].key, e.target.value)}
                placeholder="Enter hours..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>{SLEEP_FIELDS[2].unit}</Bi></span>
            </div>
          </div>

          {/* Bedtime */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SLEEP_FIELDS[3].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="time"
              value={values[SLEEP_FIELDS[3].key] || ''}
              onChange={(e) => handleChange(SLEEP_FIELDS[3].key, e.target.value)}
              lang="auto"
            />
          </div>

          {/* Bedwets */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SLEEP_FIELDS[4].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SLEEP_FIELDS[4].key] || ''}
              onChange={(e) => handleChange(SLEEP_FIELDS[4].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SLEEP_FIELDS[4].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Bedwetting Frequency Weekly */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SLEEP_FIELDS[5].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[SLEEP_FIELDS[5].key] || ''}
              onChange={(e) => handleChange(SLEEP_FIELDS[5].key, e.target.value)}
              placeholder="Enter frequency..."
              lang="auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
