
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type InfertilityDetailsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function InfertilityDetails({ values, onFieldChange, expandedSections, toggleSection }: InfertilityDetailsProps) {
  // Check if section should be hidden (when Single is selected)
  const shouldHideSection = values.maritalStatus === 'Single'

  if (shouldHideSection) {
    return null
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('infertilityDetails')}
        aria-expanded={expandedSections.infertilityDetails}
      >
        <span><Bi>5. Infertility Details</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.infertilityDetails ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.infertilityDetails ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Period of Primary Infertility Diagnosis</Bi></label>
            <div className={styles.periodContainer}>
              <div className={styles.periodField}>
                <input
                  className={styles.fieldInput}
                  type="number"
                  placeholder="Years"
                  min="0"
                  value={values['primaryInfertilityYears'] || ''}
                  onChange={(e) => onFieldChange('primaryInfertilityYears', e.target.value)}
                />
                <span className={styles.periodUnit}><Bi>Years</Bi></span>
              </div>
              <div className={styles.periodField}>
                <input
                  className={styles.fieldInput}
                  type="number"
                  placeholder="Months"
                  min="0"
                  max="11"
                  value={values['primaryInfertilityMonths'] || ''}
                  onChange={(e) => onFieldChange('primaryInfertilityMonths', e.target.value)}
                />
                <span className={styles.periodUnit}><Bi>Months</Bi></span>
              </div>
            </div>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Primary Infertility Cause</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['primaryInfertilityCause'] || ''}
              onChange={(e) => onFieldChange('primaryInfertilityCause', e.target.value)}
              placeholder="Enter primary infertility cause..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Primary Infertility Type</Bi></label>
            <select
              className={styles.select}
              value={values['primaryInfertilityType'] || ''}
              onChange={(e) => onFieldChange('primaryInfertilityType', e.target.value)}
            >
              <option value="">{opt("Select primary infertility type")}</option>
              <option value="Husband">{opt("Husband")}</option>
              <option value="Wife">{opt("Wife")}</option>
              <option value="Both">{opt("Both")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Period of Secondary Infertility Diagnosis</Bi></label>
            <div className={styles.periodContainer}>
              <div className={styles.periodField}>
                <input
                  className={styles.fieldInput}
                  type="number"
                  placeholder="Years"
                  min="0"
                  value={values['secondaryInfertilityYears'] || ''}
                  onChange={(e) => onFieldChange('secondaryInfertilityYears', e.target.value)}
                />
                <span className={styles.periodUnit}><Bi>Years</Bi></span>
              </div>
              <div className={styles.periodField}>
                <input
                  className={styles.fieldInput}
                  type="number"
                  placeholder="Months"
                  min="0"
                  max="11"
                  value={values['secondaryInfertilityMonths'] || ''}
                  onChange={(e) => onFieldChange('secondaryInfertilityMonths', e.target.value)}
                />
                <span className={styles.periodUnit}><Bi>Months</Bi></span>
              </div>
            </div>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Secondary Infertility Cause</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['secondaryInfertilityCause'] || ''}
              onChange={(e) => onFieldChange('secondaryInfertilityCause', e.target.value)}
              placeholder="Enter secondary infertility cause..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Secondary Infertility Type</Bi></label>
            <select
              className={styles.select}
              value={values['secondaryInfertilityType'] || ''}
              onChange={(e) => onFieldChange('secondaryInfertilityType', e.target.value)}
            >
              <option value="">{opt("Select secondary infertility type")}</option>
              <option value="Husband">{opt("Husband")}</option>
              <option value="Wife">{opt("Wife")}</option>
              <option value="Both">{opt("Both")}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
