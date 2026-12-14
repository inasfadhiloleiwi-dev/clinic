
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type MaritalStatusProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function MaritalStatus({ values, onFieldChange, expandedSections, toggleSection }: MaritalStatusProps) {
  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('maritalStatus')}
        aria-expanded={expandedSections.maritalStatus}
      >
        <span><Bi>3. Marital Status</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.maritalStatus ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.maritalStatus ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Marital Status</Bi></label>
            <select
              className={styles.select}
              value={values['maritalStatus'] || ''}
              onChange={(e) => onFieldChange('maritalStatus', e.target.value)}
            >
              <option value="">{opt("Select marital status")}</option>
              <option value="Single">{opt("Single")}</option>
              <option value="Divorce">{opt("Divorce")}</option>
              <option value="Widow">{opt("Widow")}</option>
              <option value="Married">{opt("Married")}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
