
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type HealthAndHygieneProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const HEALTH_FIELDS = [
  { key: 'hygieneResponsible', label: 'Who is responsible for the child\'s hygiene?', kind: 'select', options: ['Mother', 'Father', 'Other'] },
  { key: 'otherHygieneResponsible', label: 'Other hygiene responsible', kind: 'text' },
  { key: 'abdominalPain', label: 'Does the child complain of abdominal pain?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'analItching', label: 'Does the child have anal or anterior itching?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'diarrhea', label: 'Does the child have diarrhea?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'diarrheaFrequencyDaily', label: 'If yes, how many times daily?', kind: 'digits' },
  { key: 'constipation', label: 'Does the child have constipation?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'constipationFrequencyWeekly', label: 'If yes, how many times weekly?', kind: 'digits' },
]

export default function HealthAndHygiene({ values, onFieldChange, isExpanded, onToggle }: HealthAndHygieneProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = HEALTH_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'text') {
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
        <span><Bi>6. Health and Hygiene</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* Hygiene Responsible */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[0].label}</Bi></label>
            <select
              className={styles.select}
              value={values[HEALTH_FIELDS[0].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[0].key, e.target.value)}
            >
              <option value="">{opt("Select responsible person")}</option>
              {HEALTH_FIELDS[0].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Other Hygiene Responsible */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[1].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[HEALTH_FIELDS[1].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[1].key, e.target.value)}
              placeholder="Enter other responsible person..."
              lang="auto"
            />
          </div>

          {/* Abdominal Pain */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[2].label}</Bi></label>
            <select
              className={styles.select}
              value={values[HEALTH_FIELDS[2].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[2].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {HEALTH_FIELDS[2].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Anal Itching */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[3].label}</Bi></label>
            <select
              className={styles.select}
              value={values[HEALTH_FIELDS[3].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[3].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {HEALTH_FIELDS[3].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Diarrhea */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[4].label}</Bi></label>
            <select
              className={styles.select}
              value={values[HEALTH_FIELDS[4].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[4].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {HEALTH_FIELDS[4].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Diarrhea Frequency Daily */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[5].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[HEALTH_FIELDS[5].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[5].key, e.target.value)}
              placeholder="Enter frequency..."
              lang="auto"
            />
          </div>

          {/* Constipation */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[6].label}</Bi></label>
            <select
              className={styles.select}
              value={values[HEALTH_FIELDS[6].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[6].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {HEALTH_FIELDS[6].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Constipation Frequency Weekly */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{HEALTH_FIELDS[7].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[HEALTH_FIELDS[7].key] || ''}
              onChange={(e) => handleChange(HEALTH_FIELDS[7].key, e.target.value)}
              placeholder="Enter frequency..."
              lang="auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
