
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type MedicalTestsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const MEDICAL_TEST_FIELDS = [
  // CBC (Complete Blood Count)
  { key: 'wbc', label: 'WBC (White Blood Cells)', kind: 'text' },
  { key: 'lymphocytes', label: 'Lymphocytes', kind: 'text' },
  { key: 'neutrophils', label: 'Neutrophils', kind: 'text' },
  { key: 'rbc', label: 'RBC (Red Blood Cells)', kind: 'text' },
  { key: 'hb', label: 'Hb (Hemoglobin)', kind: 'text' },
  { key: 'pcv', label: 'PCV (Packed Cell Volume)', kind: 'text' },
  { key: 'platelets', label: 'Platelets', kind: 'text' },
  { key: 'esr', label: 'ESR (Erythrocyte Sedimentation Rate)', kind: 'text' },
  { key: 'crp', label: 'C-RP (C-Reactive Protein)', kind: 'text' },
  
  // Other Blood Tests
  { key: 'serumVitaminD3', label: 'Serum Vitamin D3', kind: 'text' },
  { key: 'serumFerritin', label: 'Serum Ferritin', kind: 'text' },
  { key: 'hpyloriTest', label: 'H. pylori Test', kind: 'text' },
  { key: 'tsh', label: 'TSH (Thyroid Stimulating Hormone)', kind: 'text' },
  { key: 'growthHormone', label: 'Growth hormone', kind: 'text' },
  { key: 'ttgAntibody', label: 'TTG-Antibody (Tissue Transglutaminase Antibody)', kind: 'text' },
  { key: 'celiacAntibody', label: 'Celiac antibody', kind: 'text' },
  { key: 'tsb', label: 'TSB (Total Serum Bilirubin)', kind: 'text' },
  { key: 'hepatitisA', label: 'Hepatitis A', kind: 'text' },
  { key: 'hbpathy', label: 'Hb.pathy (Hemoglobinopathy)', kind: 'text' },
  { key: 'hereditaryAnemia', label: 'Hereditary anemia', kind: 'text' },
  
  // Eye Examination
  { key: 'eyeExamination', label: 'Eye Examination', kind: 'text' },
  
  // General Urine Examination (GUE)
  { key: 'gueSugar', label: 'GUE Sugar', kind: 'text' },
  { key: 'gueAlbumin', label: 'GUE Albumin', kind: 'text' },
  { key: 'gueAmorphous', label: 'GUE Amorphous', kind: 'text' },
  { key: 'gueCaOxalate', label: 'GUE Ca Oxalate', kind: 'text' },
  { key: 'guePusCells', label: 'GUE Pus Cells', kind: 'text' },
  { key: 'gueRbcs', label: 'GUE RBCs', kind: 'text' },
  { key: 'gueCast', label: 'GUE Cast', kind: 'text' },
  { key: 'gueEpithelialCells', label: 'GUE Epithelial Cells', kind: 'text' },
  { key: 'gueUrobilinogen', label: 'GUE Urobilinogen', kind: 'text' },
  
  // Drug and Sensitivity
  { key: 'cultureAminoglycosides', label: 'Culture Aminoglycosides', kind: 'text' },
  { key: 'cultureFluoroquinolones', label: 'Culture Fluoroquinolones', kind: 'text' },
  { key: 'cultureGlycopeptides', label: 'Culture Glycopeptides', kind: 'text' },
  { key: 'cultureBetaLactam', label: 'Culture Beta-lactam', kind: 'text' },
  { key: 'cultureTetracycline', label: 'Culture Tetracycline', kind: 'text' },
  { key: 'cultureImidazolidine', label: 'Culture Imidazolidine', kind: 'text' },
  { key: 'cultureSulphaGroup', label: 'Culture Sulpha Group', kind: 'text' },
  { key: 'cultureThirdGeneration', label: 'Culture Third Generation', kind: 'text' },
  
  // Bacterial
  { key: 'candidiasis', label: 'Candidiasis', kind: 'text' },
]

export default function MedicalTests({ values, onFieldChange, isExpanded, onToggle }: MedicalTestsProps) {
  const handleChange = (key: string, raw: string) => {
    // Check if this is a Drug and Sensitivity field
    const cultureFields = MEDICAL_TEST_FIELDS.slice(31, 39).map(field => field.key)
    if (cultureFields.includes(key)) {
      // For Drug and Sensitivity checkboxes, handle boolean values
      onFieldChange(key, raw)
    } else {
      // For other fields, handle as regular text
      onFieldChange(key, raw)
    }
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <span><Bi>9. Medical Tests</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        {/* CBC Section */}
        <div className={styles.questionSeparator}><Bi>CBC (Complete Blood Count)</Bi></div>
        <div className={styles.fieldGrid}>
          {MEDICAL_TEST_FIELDS.slice(0, 9).map((field) => (
            <div key={field.key} className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>{field.label}</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[field.key] || ''}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={`Enter ${field.label.toLowerCase()}...`}
                lang="auto"
              />
            </div>
          ))}
        </div>

        {/* Other Blood Tests Section */}
        <div className={styles.questionSeparator}><Bi>Other Blood Tests</Bi></div>
        <div className={styles.fieldGrid}>
          {MEDICAL_TEST_FIELDS.slice(9, 21).map((field) => (
            <div key={field.key} className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>{field.label}</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[field.key] || ''}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={`Enter ${field.label.toLowerCase()}...`}
                lang="auto"
              />
            </div>
          ))}
        </div>

        {/* Eye Examination Section */}
        <div className={styles.questionSeparator}><Bi>Eye Examination</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{MEDICAL_TEST_FIELDS[21].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[MEDICAL_TEST_FIELDS[21].key] || ''}
              onChange={(e) => handleChange(MEDICAL_TEST_FIELDS[21].key, e.target.value)}
              placeholder="Enter eye examination results..."
              lang="auto"
            />
          </div>
        </div>

        {/* GUE Section */}
        <div className={styles.questionSeparator}><Bi>General Urine Examination (GUE)</Bi></div>
        <div className={styles.fieldGrid}>
          {MEDICAL_TEST_FIELDS.slice(22, 31).map((field) => (
            <div key={field.key} className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>{field.label}</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[field.key] || ''}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={`Enter ${field.label.toLowerCase()}...`}
                lang="auto"
              />
            </div>
          ))}
        </div>

        {/* Drug and Sensitivity Section */}
        <div className={styles.questionSeparator}><Bi>Drug and Sensitivity</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Drug and Sensitivity Tests</Bi></label>
            <div className={styles.checkboxGroupGrid}>
              {MEDICAL_TEST_FIELDS.slice(31, 39).map((field) => (
                <label key={field.key} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values[field.key] === 'true'}
                    onChange={(e) => handleChange(field.key, e.target.checked.toString())}
                  />
                  <span>{field.label.replace('Culture ', '')}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Bacterial Section */}
        <div className={styles.questionSeparator}><Bi>Bacterial</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Growth of bacteria</Bi></label>
            <select
              className={styles.select}
              value={values['bacterialGrowth'] || ''}
              onChange={(e) => onFieldChange('bacterialGrowth', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          {values['bacterialGrowth'] === 'Yes' && (
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Bacterial type (Select all that apply)</Bi></label>
              <div className={styles.checkboxGroupGrid}>
                {[
                  { value: 'St.au', label: 'St.au' },
                  { value: 'Ent.fec', label: 'Ent.fec' },
                  { value: 'K.spp', label: 'K.spp' },
                  { value: 'Psu.spp', label: 'Psu.spp' },
                  { value: 'E.coli', label: 'E.coli' },
                  { value: 'St.hemolytic', label: 'St.hemolytic' },
                  { value: 'Candidiasis', label: 'Candidiasis' }
                ].map((bacteria) => {
                  const selectedBacteria = values['bacterialType'] ? values['bacterialType'].split(',') : []
                  const isChecked = selectedBacteria.includes(bacteria.value)
                  
                  return (
                    <label key={bacteria.value} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={isChecked}
                        onChange={(e) => {
                          const currentValues = values['bacterialType'] ? values['bacterialType'].split(',') : []
                          if (e.target.checked) {
                            const newValues = [...currentValues, bacteria.value]
                            onFieldChange('bacterialType', newValues.join(','))
                          } else {
                            const newValues = currentValues.filter(v => v !== bacteria.value)
                            onFieldChange('bacterialType', newValues.join(','))
                          }
                        }}
                      />
                      <span><Bi>{bacteria.label}</Bi></span>
                    </label>
                  )
                })}
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={(values['bacterialType'] || '').split(',').includes('Others')}
                    onChange={(e) => {
                      const currentValues = values['bacterialType'] ? values['bacterialType'].split(',') : []
                      if (e.target.checked) {
                        const newValues = [...currentValues, 'Others']
                        onFieldChange('bacterialType', newValues.join(','))
                      } else {
                        const newValues = currentValues.filter(v => v !== 'Others')
                        onFieldChange('bacterialType', newValues.join(','))
                        // Clear the other text when unchecking Others
                        onFieldChange('bacterialTypeOther', '')
                      }
                    }}
                  />
                  <span><Bi>Others</Bi></span>
                </label>
              </div>
              {(values['bacterialType'] || '').split(',').includes('Others') && (
                <div className={styles.othersInputContainer}>
                  <input
                    className={styles.fieldInput}
                    type="text"
                    value={values['bacterialTypeOther'] || ''}
                    onChange={(e) => onFieldChange('bacterialTypeOther', e.target.value)}
                    placeholder="Specify other bacterial type..."
                    lang="auto"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
