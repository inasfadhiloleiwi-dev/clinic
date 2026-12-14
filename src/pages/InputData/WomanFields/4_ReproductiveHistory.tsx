
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type ReproductiveHistoryProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function ReproductiveHistory({ values, onFieldChange, expandedSections, toggleSection }: ReproductiveHistoryProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw.replace(/\D/g, '') // digits only for counts
    onFieldChange(key, val)
  }

  // Check if section should be hidden (when Single is selected)
  const shouldHideSection = values.maritalStatus === 'Single'

  if (shouldHideSection) {
    return null
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('reproductiveHistory')}
        aria-expanded={expandedSections.reproductiveHistory}
      >
        <span><Bi>4. Reproductive History</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.reproductiveHistory ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.reproductiveHistory ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of Pregnancies</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfPregnancies'] || ''}
              onChange={(e) => handleChange('numberOfPregnancies', e.target.value)}
              placeholder="Enter number of pregnancies..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of Births</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfBirths'] || ''}
              onChange={(e) => handleChange('numberOfBirths', e.target.value)}
              placeholder="Enter number of births..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of Abortions</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfAbortions'] || ''}
              onChange={(e) => handleChange('numberOfAbortions', e.target.value)}
              placeholder="Enter number of abortions..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of Natural Deliveries</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfNaturalDeliveries'] || ''}
              onChange={(e) => handleChange('numberOfNaturalDeliveries', e.target.value)}
              placeholder="Enter number of natural deliveries..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of C-Section Deliveries</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfCSectionDeliveries'] || ''}
              onChange={(e) => handleChange('numberOfCSectionDeliveries', e.target.value)}
              placeholder="Enter number of c-section deliveries..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of Cervical Cerclages</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfCervicalCerclages'] || ''}
              onChange={(e) => handleChange('numberOfCervicalCerclages', e.target.value)}
              placeholder="Enter number of cervical cerclages..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Type of Feeding</Bi></label>
            <select
              className={styles.select}
              value={values['typeOfFeeding'] || ''}
              onChange={(e) => onFieldChange('typeOfFeeding', e.target.value)}
            >
              <option value="">{opt("Select type of feeding")}</option>
              <option value="breastfeeding">{opt("Breastfeeding")}</option>
              <option value="bottle feeding">{opt("Bottle Feeding")}</option>
              <option value="mixed">{opt("Mixed")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Last C-Section Date</Bi></label>
            <input
              className={styles.fieldInput}
              type="date"
              value={values['lastCSectionDate'] || ''}
              onChange={(e) => onFieldChange('lastCSectionDate', e.target.value)}
              lang="auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
