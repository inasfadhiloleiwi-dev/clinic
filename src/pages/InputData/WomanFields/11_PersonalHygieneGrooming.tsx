
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type PersonalHygieneGroomingProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function PersonalHygieneGrooming({ values, onFieldChange, expandedSections, toggleSection }: PersonalHygieneGroomingProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'underwearChangeWeekly') {
      val = raw.replace(/\D/g, '') // digits only for frequency
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('personalHygiene')}
        aria-expanded={expandedSections.personalHygiene}
      >
        <span><Bi>11. Personal Hygiene and Grooming</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.personalHygiene ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.personalHygiene ? styles.expanded : ''}`}>
        {/* Underwear Hygiene */}
        <div className={styles.questionSeparator}><Bi>Underwear Hygiene</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many times do you change underwear weekly?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['underwearChangeWeekly'] || ''}
              onChange={(e) => handleChange('underwearChangeWeekly', e.target.value)}
              placeholder="Enter number..."
              lang="auto"
            />
          </div>
        </div>

        {/* Sensitive Area Cleaning Practices */}
        <div className={styles.questionSeparator}><Bi>Sensitive Area Cleaning Practices</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you engage in improper cleaning behaviors?</Bi></label>
            <select
              className={styles.select}
              value={values['improperCleaningBehaviors'] || ''}
              onChange={(e) => onFieldChange('improperCleaningBehaviors', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you use herbal substances to tighten or clean sensitive areas?</Bi></label>
            <select
              className={styles.select}
              value={values['herbalSubstancesCleaning'] || ''}
              onChange={(e) => onFieldChange('herbalSubstancesCleaning', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {/* Hair Removal in Sensitive Areas */}
        <div className={styles.questionSeparator}><Bi>Hair Removal in Sensitive Areas</Bi></div>
        
        {/* Laser Usage */}
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you use laser for:</Bi></label>
          <div className={styles.checkboxGroupGrid}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={values['laserHairRemoval'] === 'true'}
                onChange={(e) => onFieldChange('laserHairRemoval', e.target.checked ? 'true' : 'false')}
              />
              <span><Bi>Hair removal?</Bi></span>
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={values['laserWhitening'] === 'true'}
                onChange={(e) => onFieldChange('laserWhitening', e.target.checked ? 'true' : 'false')}
              />
              <span><Bi>Whitening?</Bi></span>
            </label>
          </div>
        </div>
        
        {/* Chemical Hair Removal */}
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you use chemical substances for hair removal?</Bi></label>
            <select
              className={styles.select}
              value={values['chemicalHairRemoval'] || ''}
              onChange={(e) => onFieldChange('chemicalHairRemoval', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
