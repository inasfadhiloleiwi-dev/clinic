
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type SocialAndBehavioralDevelopmentProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const SOCIAL_FIELDS = [
  { key: 'playsWithOtherChildren', label: 'Does the child play with other children?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'playHoursDaily', label: 'How many hours daily?', kind: 'digits', unit: 'hours' },
  { key: 'playsWithFriendsDuringSports', label: 'Does the child play with friends during sports lessons?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'isIsolationist', label: 'Is the child an isolationist?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'isHostile', label: 'Is the child hostile?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'parentsTalkToChild', label: 'Do the parents talk to the child regularly?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'rejectsOrders', label: 'Does the child reject orders?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'complainsFrequently', label: 'Does the child complain frequently?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'hatesSchool', label: 'Does the child hate school/kindergardian?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'hatesStudying', label: 'Does the child hate studying?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'abusedByParents', label: 'Is the child abused by parents?', kind: 'select', options: ['Yes', 'No'] },
]

export default function SocialAndBehavioralDevelopment({ values, onFieldChange, isExpanded, onToggle }: SocialAndBehavioralDevelopmentProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = SOCIAL_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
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
        <span><Bi>4. Social and Behavioral Development</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* Plays With Other Children */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[0].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[0].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[0].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[0].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Play Hours Daily */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[1].label}</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[SOCIAL_FIELDS[1].key] || ''}
                onChange={(e) => handleChange(SOCIAL_FIELDS[1].key, e.target.value)}
                placeholder="Enter hours..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>{SOCIAL_FIELDS[1].unit}</Bi></span>
            </div>
          </div>

          {/* Plays With Friends During Sports */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[2].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[2].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[2].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[2].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Is Isolationist */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[3].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[3].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[3].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[3].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Is Hostile */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[4].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[4].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[4].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[4].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Parents Talk To Child */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[5].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[5].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[5].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[5].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Rejects Orders */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[6].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[6].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[6].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[6].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Complains Frequently */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[7].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[7].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[7].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[7].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Hates School */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[8].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[8].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[8].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[8].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Hates Studying */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[9].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[9].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[9].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[9].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Abused By Parents */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SOCIAL_FIELDS[10].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SOCIAL_FIELDS[10].key] || ''}
              onChange={(e) => handleChange(SOCIAL_FIELDS[10].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SOCIAL_FIELDS[10].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
