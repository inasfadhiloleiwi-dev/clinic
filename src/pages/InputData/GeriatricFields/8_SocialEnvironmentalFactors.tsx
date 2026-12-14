
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type SocialEnvironmentalFactorsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function SocialEnvironmentalFactors({ values, onFieldChange, expandedSections, toggleSection }: SocialEnvironmentalFactorsProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'checkbox') {
      // For checkboxes, toggle between 'true' and 'false'
      val = raw === 'true' ? 'false' : 'true'
    } else {
      // Allow all text characters
      val = raw
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('socialEnvironmentalFactors')}
        aria-expanded={expandedSections.socialEnvironmentalFactors}
      >
        <span><Bi>{"8. Social & Environmental Factors"}</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.socialEnvironmentalFactors ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.socialEnvironmentalFactors ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          
          {/* Primary caregiver */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Primary caregiver</Bi></label>
            <div className={styles.checkboxGroupGrid}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['primaryCaregiver_self'] === 'true'}
                  onChange={(e) => handleChange('primaryCaregiver_self', e.target.checked.toString())}
                />
                <span><Bi>Self</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['primaryCaregiver_spouse'] === 'true'}
                  onChange={(e) => handleChange('primaryCaregiver_spouse', e.target.checked.toString())}
                />
                <span><Bi>Spouse</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['primaryCaregiver_child'] === 'true'}
                  onChange={(e) => handleChange('primaryCaregiver_child', e.target.checked.toString())}
                />
                <span><Bi>Child</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['primaryCaregiver_other'] === 'true'}
                  onChange={(e) => handleChange('primaryCaregiver_other', e.target.checked.toString())}
                />
                <span><Bi>Other</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Social support */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Social support</Bi></label>
            <div className={styles.radioGroupGrid}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="socialSupport"
                  value="Strong"
                  checked={values['socialSupport'] === 'Strong'}
                  onChange={(e) => handleChange('socialSupport', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Strong</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="socialSupport"
                  value="Limited"
                  checked={values['socialSupport'] === 'Limited'}
                  onChange={(e) => handleChange('socialSupport', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Limited</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="socialSupport"
                  value="None"
                  checked={values['socialSupport'] === 'None'}
                  onChange={(e) => handleChange('socialSupport', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>None</Bi></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
