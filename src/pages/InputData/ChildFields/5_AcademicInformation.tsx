
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type AcademicInformationProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const ACADEMIC_FIELDS = [
  { key: 'academicYear', label: 'Child\'s Academic Year', kind: 'text' },
  { key: 'academicLevel', label: 'Academic Level', kind: 'select', options: ['Excellent', 'Good', 'Average', 'Poor'] },
  { key: 'attendsDaycare', label: 'Does the child attend daycare?', kind: 'select', options: ['Yes', 'No'] },
]

export default function AcademicInformation({ values, onFieldChange, isExpanded, onToggle }: AcademicInformationProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = ACADEMIC_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'text') {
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
        <span><Bi>5. Academic Information</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* Academic Year */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{ACADEMIC_FIELDS[0].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[ACADEMIC_FIELDS[0].key] || ''}
              onChange={(e) => handleChange(ACADEMIC_FIELDS[0].key, e.target.value)}
              placeholder="Enter academic year..."
              lang="auto"
            />
          </div>

          {/* Academic Level */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{ACADEMIC_FIELDS[1].label}</Bi></label>
            <select
              className={styles.select}
              value={values[ACADEMIC_FIELDS[1].key] || ''}
              onChange={(e) => handleChange(ACADEMIC_FIELDS[1].key, e.target.value)}
            >
              <option value="">{opt("Select level")}</option>
              {ACADEMIC_FIELDS[1].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Attends Daycare */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{ACADEMIC_FIELDS[2].label}</Bi></label>
            <select
              className={styles.select}
              value={values[ACADEMIC_FIELDS[2].key] || ''}
              onChange={(e) => handleChange(ACADEMIC_FIELDS[2].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {ACADEMIC_FIELDS[2].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
