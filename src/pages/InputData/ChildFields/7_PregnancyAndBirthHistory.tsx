
import styles from './ChildFields.module.css'
import { useState, useEffect } from 'react'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type PregnancyAndBirthHistoryProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const PREGNANCY_FIELDS = [
  { key: 'birthType', label: 'Birth Type', kind: 'select', options: ['Natural', 'C-section'] },
  { key: 'motherDiseasesDuringPregnancy', label: 'Did the mother experience any diseases during pregnancy?', kind: 'select', options: ['Epilepsy', 'Hypertension', 'Thyroid disease', 'Torch infections', 'Diabetes Mellitus', 'Other'] },
  { key: 'otherMotherDiseases', label: 'Other diseases during pregnancy', kind: 'text' },
]

export default function PregnancyAndBirthHistory({ values, onFieldChange, isExpanded, onToggle }: PregnancyAndBirthHistoryProps) {
  const [showOtherDiseases, setShowOtherDiseases] = useState(values['motherDiseasesDuringPregnancy'] === 'Other')

  useEffect(() => {
    setShowOtherDiseases(values['motherDiseasesDuringPregnancy'] === 'Other')
  }, [values['motherDiseasesDuringPregnancy']])

  const handleChange = (key: string, raw: string) => {
    const spec = PREGNANCY_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'text' || kind === 'select') {
      val = raw
    }
    onFieldChange(key, val)
  }

  const handleDiseaseChange = (value: string) => {
    onFieldChange('motherDiseasesDuringPregnancy', value)
    if (value !== 'Other') {
      // Clear the other diseases field when not selecting "Other"
      onFieldChange('otherMotherDiseases', '')
    }
    setShowOtherDiseases(value === 'Other')
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <span><Bi>7. Pregnancy and Birth History</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* Birth Type */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{PREGNANCY_FIELDS[0].label}</Bi></label>
            <select
              className={styles.select}
              value={values[PREGNANCY_FIELDS[0].key] || ''}
              onChange={(e) => handleChange(PREGNANCY_FIELDS[0].key, e.target.value)}
            >
              <option value="">{opt("Select birth type")}</option>
              {PREGNANCY_FIELDS[0].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Mother Diseases During Pregnancy */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{PREGNANCY_FIELDS[1].label}</Bi></label>
            <select
              className={styles.select}
              value={values[PREGNANCY_FIELDS[1].key] || ''}
              onChange={(e) => handleDiseaseChange(e.target.value)}
            >
              <option value="">{opt("Select disease")}</option>
              {PREGNANCY_FIELDS[1].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Other Mother Diseases - Conditional */}
          {showOtherDiseases && (
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>{PREGNANCY_FIELDS[2].label}</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[PREGNANCY_FIELDS[2].key] || ''}
                onChange={(e) => handleChange(PREGNANCY_FIELDS[2].key, e.target.value)}
                placeholder="Enter other diseases..."
                lang="auto"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
