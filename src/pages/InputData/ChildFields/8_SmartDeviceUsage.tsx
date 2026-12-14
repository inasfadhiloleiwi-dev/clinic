
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type SmartDeviceUsageProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const SMART_DEVICE_FIELDS = [
  { key: 'smartDeviceHoursDaily', label: 'How many hours daily does the child use smart devices?', kind: 'digits', unit: 'hours' },
  { key: 'playsGamesOrWatchesMedia', label: 'Does the child play video games or watch media on smart devices?', kind: 'select', options: ['Yes', 'No'] },
]

export default function SmartDeviceUsage({ values, onFieldChange, isExpanded, onToggle }: SmartDeviceUsageProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = SMART_DEVICE_FIELDS.find(f => f.key === key)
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
        <span><Bi>8. Smart Device Usage</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* Smart Device Hours Daily */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SMART_DEVICE_FIELDS[0].label}</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[SMART_DEVICE_FIELDS[0].key] || ''}
                onChange={(e) => handleChange(SMART_DEVICE_FIELDS[0].key, e.target.value)}
                placeholder="Enter hours..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>{SMART_DEVICE_FIELDS[0].unit}</Bi></span>
            </div>
          </div>

          {/* Plays Games Or Watches Media */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{SMART_DEVICE_FIELDS[1].label}</Bi></label>
            <select
              className={styles.select}
              value={values[SMART_DEVICE_FIELDS[1].key] || ''}
              onChange={(e) => handleChange(SMART_DEVICE_FIELDS[1].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {SMART_DEVICE_FIELDS[1].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
