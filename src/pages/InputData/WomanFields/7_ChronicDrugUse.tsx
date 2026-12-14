
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'

type ChronicDrugUseProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function ChronicDrugUse({ values, onFieldChange, expandedSections, toggleSection }: ChronicDrugUseProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'yearsOfTreatment' || key === 'monthsOfTreatment') {
      val = raw.replace(/\D/g, '') // digits only for years/months
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('chronicDrugUse')}
        aria-expanded={expandedSections.chronicDrugUse}
      >
        <span><Bi>7. Chronic Drug Use</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.chronicDrugUse ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.chronicDrugUse ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Name of Drugs</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['drugNames'] || ''}
              onChange={(e) => handleChange('drugNames', e.target.value)}
              placeholder="Enter drug names..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Years Spent on Treatment</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['yearsOfTreatment'] || ''}
              onChange={(e) => handleChange('yearsOfTreatment', e.target.value)}
              placeholder="Enter years of treatment..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Months Spent on Treatment</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['monthsOfTreatment'] || ''}
              onChange={(e) => handleChange('monthsOfTreatment', e.target.value)}
              placeholder="Enter months of treatment..."
              lang="auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
