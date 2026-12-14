
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type WifeMedicalTestsClinicalHistoryProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function WifeMedicalTestsClinicalHistory({ values, onFieldChange, expandedSections, toggleSection }: WifeMedicalTestsClinicalHistoryProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'iuiAttempts') {
      val = raw.replace(/\D/g, '') // digits only for attempts
    }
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
        onClick={() => toggleSection('wifeMedicalTests')}
        aria-expanded={expandedSections.wifeMedicalTests}
      >
        <span><Bi>14. Wife's Medical Tests and Clinical History</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.wifeMedicalTests ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.wifeMedicalTests ? styles.expanded : ''}`}>
        {/* Reproductive History */}
        <div className={styles.questionSeparator}><Bi>Reproductive History</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Have you undergone IUI before?</Bi></label>
            <select
              className={styles.select}
              value={values['iuiBefore'] || ''}
              onChange={(e) => onFieldChange('iuiBefore', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          {values['iuiBefore'] === 'Yes' && (
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Number of attempts:</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['iuiAttempts'] || ''}
                onChange={(e) => handleChange('iuiAttempts', e.target.value)}
                placeholder="Enter number..."
                lang="auto"
              />
            </div>
          )}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Have you undergone IVF before?</Bi></label>
            <select
              className={styles.select}
              value={values['ivfBefore'] || ''}
              onChange={(e) => onFieldChange('ivfBefore', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Have you used fertility induction steroids?</Bi></label>
            <select
              className={styles.select}
              value={values['fertilityInductionSteroids'] || ''}
              onChange={(e) => onFieldChange('fertilityInductionSteroids', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {/* Ultrasound Doppler Results (7th Month of Pregnancy) */}
        <div className={styles.questionSeparator}><Bi>Ultrasound Doppler Results (7th Month of Pregnancy)</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Oligohydramnios:</Bi></label>
            <div className={styles.checkboxGroupGrid} style={{ marginTop: '0.5rem' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['oligohydramnios'] === 'true'}
                  onChange={(e) => onFieldChange('oligohydramnios', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['oligohydramnios'] === 'false'}
                  onChange={(e) => onFieldChange('oligohydramnios', e.target.checked ? 'false' : 'true')}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Polyhydramnios:</Bi></label>
            <div className={styles.checkboxGroupGrid} style={{ marginTop: '0.5rem' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['polyhydramnios'] === 'true'}
                  onChange={(e) => onFieldChange('polyhydramnios', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['polyhydramnios'] === 'false'}
                  onChange={(e) => onFieldChange('polyhydramnios', e.target.checked ? 'false' : 'true')}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Bilateral Fetal Pyelectasis:</Bi></label>
            <div className={styles.checkboxGroupGrid} style={{ marginTop: '0.5rem' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['bilateralFetalPyelectasis'] === 'true'}
                  onChange={(e) => onFieldChange('bilateralFetalPyelectasis', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['bilateralFetalPyelectasis'] === 'false'}
                  onChange={(e) => onFieldChange('bilateralFetalPyelectasis', e.target.checked ? 'false' : 'true')}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Unilateral Fetal Pyelectasis:</Bi></label>
            <div className={styles.checkboxGroupGrid} style={{ marginTop: '0.5rem' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['unilateralFetalPyelectasis'] === 'true'}
                  onChange={(e) => onFieldChange('unilateralFetalPyelectasis', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['unilateralFetalPyelectasis'] === 'false'}
                  onChange={(e) => onFieldChange('unilateralFetalPyelectasis', e.target.checked ? 'false' : 'true')}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
        </div>

        {/* Pap Smear Results */}
        <div className={styles.questionSeparator}><Bi>Pap Smear Results</Bi></div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Normal:</Bi></label>
          <div className={styles.checkboxGroupGrid} style={{ marginTop: '0.5rem' }}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={values['papSmearNormal2'] === 'true'}
                onChange={(e) => onFieldChange('papSmearNormal2', e.target.checked ? 'true' : 'false')}
              />
              <span><Bi>Yes</Bi></span>
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={values['papSmearNormal2'] === 'false'}
                onChange={(e) => onFieldChange('papSmearNormal2', e.target.checked ? 'false' : 'true')}
              />
              <span><Bi>No</Bi></span>
            </label>
          </div>
          
          <div style={{ marginTop: '1rem' }}>
            <label className={styles.fieldLabel}><Bi>If Abnormal:</Bi></label>
            <div className={styles.checkboxGroupGrid} style={{ marginTop: '0.5rem' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['papSmearAcuteInflammatory2'] === 'true'}
                  onChange={(e) => onFieldChange('papSmearAcuteInflammatory2', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Acute inflammatory cells</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['papSmearChronicInflammatory2'] === 'true'}
                  onChange={(e) => onFieldChange('papSmearChronicInflammatory2', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Chronic inflammatory cells</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['papSmearASCUS2'] === 'true'}
                  onChange={(e) => onFieldChange('papSmearASCUS2', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>ASC-US</Bi></span>
              </label>
            </div>
            
            <div style={{ marginTop: '1rem' }}>
              <label className={styles.fieldLabel}><Bi>HPV:</Bi></label>
              <select
                className={styles.select}
                value={values['papSmearHPV2'] || ''}
                onChange={(e) => onFieldChange('papSmearHPV2', e.target.value)}
                style={{ marginTop: '0.5rem' }}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Positive">{opt("Positive")}</option>
                <option value="Negative">{opt("Negative")}</option>
              </select>
              {values['papSmearHPV2'] === 'Positive' && (
                <div style={{ marginTop: '0.5rem' }}>
                  <label className={styles.fieldLabel}><Bi>Risk:</Bi></label>
                  <select
                    className={styles.select}
                    value={values['papSmearRisk2'] || ''}
                    onChange={(e) => onFieldChange('papSmearRisk2', e.target.value)}
                    style={{ marginTop: '0.5rem' }}
                  >
                    <option value="">{opt("Select option")}</option>
                    <option value="High Risk">{opt("High Risk")}</option>
                    <option value="Low Risk">{opt("Low Risk")}</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
