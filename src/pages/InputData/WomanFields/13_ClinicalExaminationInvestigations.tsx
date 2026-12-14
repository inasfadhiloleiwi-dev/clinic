
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type ClinicalExaminationInvestigationsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function ClinicalExaminationInvestigations({ values, onFieldChange, expandedSections, toggleSection }: ClinicalExaminationInvestigationsProps) {
  // Check if section should be hidden (when Single is selected)
  const shouldHideSection = values.maritalStatus === 'Single'

  if (shouldHideSection) {
    return null
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('medicalTests')}
        aria-expanded={expandedSections.medicalTests}
      >
        <span><Bi>13. Clinical Examination and Investigations</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.medicalTests ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.medicalTests ? styles.expanded : ''}`}>
        {/* Cervical Examination */}
        <div className={styles.questionSeparator}><Bi>Cervical Examination</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Cervical Ulcer</Bi></label>
            <select
              className={styles.select}
              value={values['cervicalUlcer'] || ''}
              onChange={(e) => onFieldChange('cervicalUlcer', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Big">{opt("Big")}</option>
              <option value="Medium">{opt("Medium")}</option>
              <option value="None">{opt("None")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Cervical Culture Results</Bi></label>
            <select
              className={styles.select}
              value={values['cervicalCultureResults'] || ''}
              onChange={(e) => onFieldChange('cervicalCultureResults', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Negative">{opt("Negative")}</option>
              <option value="Positive">{opt("Positive")}</option>
            </select>
          </div>
          {values['cervicalCultureResults'] === 'Positive' && (
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Cervical Culture Type (Select all that apply)</Bi></label>
              <div className={styles.checkboxGroupGrid}>
                {[
                  { value: 'STD (N.G/Ch.T/TV)', label: 'STD (N.G/Ch.T/TV)' },
                  { value: 'Bacterial vaginosis', label: 'Bacterial vaginosis' },
                  { value: 'Candidiasis', label: 'Candidiasis' }
                ].map((type) => {
                  const selectedTypes = values['cervicalCultureType'] ? values['cervicalCultureType'].split(',') : []
                  const isChecked = selectedTypes.includes(type.value)
                  
                  return (
                    <label key={type.value} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={isChecked}
                        onChange={(e) => {
                          const currentValues = values['cervicalCultureType'] ? values['cervicalCultureType'].split(',') : []
                          if (e.target.checked) {
                            const newValues = [...currentValues, type.value]
                            onFieldChange('cervicalCultureType', newValues.join(','))
                          } else {
                            const newValues = currentValues.filter(v => v !== type.value)
                            onFieldChange('cervicalCultureType', newValues.join(','))
                          }
                        }}
                      />
                      <span><Bi>{type.label}</Bi></span>
                    </label>
                  )
                })}
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={(values['cervicalCultureType'] || '').split(',').includes('Others')}
                    onChange={(e) => {
                      const currentValues = values['cervicalCultureType'] ? values['cervicalCultureType'].split(',') : []
                      if (e.target.checked) {
                        const newValues = [...currentValues, 'Others']
                        onFieldChange('cervicalCultureType', newValues.join(','))
                      } else {
                        const newValues = currentValues.filter(v => v !== 'Others')
                        onFieldChange('cervicalCultureType', newValues.join(','))
                        // Clear the other text when unchecking Others
                        onFieldChange('cervicalCultureTypeOther', '')
                      }
                    }}
                  />
                  <span><Bi>Others</Bi></span>
                </label>
              </div>
              {(values['cervicalCultureType'] || '').split(',').includes('Others') && (
                <div className={styles.othersInputContainer}>
                  <input
                    className={styles.fieldInput}
                    type="text"
                    value={values['cervicalCultureTypeOther'] || ''}
                    onChange={(e) => onFieldChange('cervicalCultureTypeOther', e.target.value)}
                    placeholder="Specify other cervical culture type..."
                    lang="auto"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Culture Results (Common Antibiotics) */}
        <div className={styles.questionSeparator}><Bi>Culture Results (Common Antibiotics)</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Aminoglycosides (AK/GN)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivityAminoglycosides'] || ''}
              onChange={(e) => onFieldChange('sensitivityAminoglycosides', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Fourth Generation (CIP/MXF/NOR)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivityFourthGen'] || ''}
              onChange={(e) => onFieldChange('sensitivityFourthGen', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Glycopeptides (Vancomycin)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivityGlycopeptides'] || ''}
              onChange={(e) => onFieldChange('sensitivityGlycopeptides', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Beta-lactam (IPM/MEM/AMC)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivityBetaLactam'] || ''}
              onChange={(e) => onFieldChange('sensitivityBetaLactam', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Tetracycline (DO)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivityTetracycline'] || ''}
              onChange={(e) => onFieldChange('sensitivityTetracycline', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Imidazolidine-2,4-Dione (F)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivityImidazolidine'] || ''}
              onChange={(e) => onFieldChange('sensitivityImidazolidine', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Sulpha Group (TMP)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivitySulpha'] || ''}
              onChange={(e) => onFieldChange('sensitivitySulpha', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Third Generation (CX/CTX/CFM/CXM/FED)</Bi></label>
            <select
              className={styles.select}
              value={values['sensitivityThirdGen'] || ''}
              onChange={(e) => onFieldChange('sensitivityThirdGen', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Sensitive">{opt("Sensitive")}</option>
              <option value="Resistant">{opt("Resistant")}</option>
            </select>
          </div>
        </div>

        {/* Pap Smear Results */}
        <div className={styles.questionSeparator}><Bi>Pap Smear Results</Bi></div>
        <div className={styles.fieldItem}>
          <div className={styles.checkboxGroupGrid}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={values['papSmearNormal'] === 'true'}
                onChange={(e) => onFieldChange('papSmearNormal', e.target.checked ? 'true' : 'false')}
              />
              <span><Bi>Normal</Bi></span>
            </label>
          </div>
          
          <div style={{ marginTop: '1rem' }}>
            <label className={styles.fieldLabel}><Bi>If Abnormal:</Bi></label>
            <div className={styles.checkboxGroupGrid} style={{ marginTop: '0.5rem' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['papSmearAcuteInflammatory'] === 'true'}
                  onChange={(e) => onFieldChange('papSmearAcuteInflammatory', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Acute inflammatory cells</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['papSmearChronicInflammatory'] === 'true'}
                  onChange={(e) => onFieldChange('papSmearChronicInflammatory', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Chronic inflammatory cells</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['papSmearASCUS'] === 'true'}
                  onChange={(e) => onFieldChange('papSmearASCUS', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>ASC-US</Bi></span>
              </label>
            </div>
            
            <div style={{ marginTop: '1rem' }}>
              <label className={styles.fieldLabel}><Bi>HPV:</Bi></label>
              <select
                className={styles.select}
                value={values['papSmearHPV'] || ''}
                onChange={(e) => onFieldChange('papSmearHPV', e.target.value)}
                style={{ marginTop: '0.5rem' }}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Positive">{opt("Positive")}</option>
                <option value="Negative">{opt("Negative")}</option>
                <option value="Not tested">{opt("Not tested")}</option>
              </select>
              {values['papSmearHPV'] === 'Positive' && (
                <div style={{ marginTop: '0.5rem' }}>
                  <label className={styles.fieldLabel}><Bi>Risk:</Bi></label>
                  <select
                    className={styles.select}
                    value={values['papSmearRisk'] || ''}
                    onChange={(e) => onFieldChange('papSmearRisk', e.target.value)}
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
