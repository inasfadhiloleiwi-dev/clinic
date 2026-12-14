
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type InvestigationsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function Investigations({ values, onFieldChange, expandedSections, toggleSection }: InvestigationsProps) {
  const handleChange = (key: string, raw: string) => {
    onFieldChange(key, raw)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('investigations')}
        aria-expanded={expandedSections.investigations}
      >
        <span><Bi>9. Investigations (if applicable)</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.investigations ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.investigations ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          
          {/* CBC - Hb */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>CBC - Hb (Hemoglobin)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['cbcHb'] || ''}
              onChange={(e) => handleChange('cbcHb', e.target.value)}
              placeholder="Enter Hb value..."
              lang="auto"
            />
          </div>
          
          {/* CBC - ESR */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>CBC - ESR (Erythrocyte Sedimentation Rate)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['cbcEsr'] || ''}
              onChange={(e) => handleChange('cbcEsr', e.target.value)}
              placeholder="Enter ESR value..."
              lang="auto"
            />
          </div>
          
          {/* Blood Glucose */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Blood Glucose</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['bloodGlucose'] || ''}
              onChange={(e) => handleChange('bloodGlucose', e.target.value)}
              placeholder="Enter blood glucose value..."
              lang="auto"
            />
          </div>
          
          {/* HbA1c */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>HbA1c (Glycated Hemoglobin)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['hba1c'] || ''}
              onChange={(e) => handleChange('hba1c', e.target.value)}
              placeholder="Enter HbA1c value..."
              lang="auto"
            />
          </div>
          
          {/* Renal Function */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Renal Function (Urea / Creatinine)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['renalFunction'] || ''}
              onChange={(e) => handleChange('renalFunction', e.target.value)}
              placeholder="Enter renal function values..."
              lang="auto"
            />
          </div>
          
          {/* Lipid Profile */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Lipid Profile</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['lipidProfile'] || ''}
              onChange={(e) => handleChange('lipidProfile', e.target.value)}
              placeholder="Enter lipid profile values..."
              lang="auto"
            />
          </div>
          
          {/* Vitamin D */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Vitamin D</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['vitaminD'] || ''}
              onChange={(e) => handleChange('vitaminD', e.target.value)}
              placeholder="Enter vitamin D value..."
              lang="auto"
            />
          </div>
          
          {/* Calcium */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Calcium</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['calcium'] || ''}
              onChange={(e) => handleChange('calcium', e.target.value)}
              placeholder="Enter calcium value..."
              lang="auto"
            />
          </div>
          
          {/* ECG */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>ECG (Electrocardiogram)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['ecg'] || ''}
              onChange={(e) => handleChange('ecg', e.target.value)}
              placeholder="Enter ECG findings..."
              lang="auto"
            />
          </div>
          
          {/* Chest X-ray */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Chest X-ray</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['chestXray'] || ''}
              onChange={(e) => handleChange('chestXray', e.target.value)}
              placeholder="Enter chest X-ray findings..."
              lang="auto"
            />
          </div>
          
          {/* Bone Density */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Bone Density (if indicated)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['boneDensity'] || ''}
              onChange={(e) => handleChange('boneDensity', e.target.value)}
              placeholder="Enter bone density results..."
              lang="auto"
            />
          </div>
          
          {/* ECHO */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>ECHO (Echocardiogram)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['echo'] || ''}
              onChange={(e) => handleChange('echo', e.target.value)}
              placeholder="Enter echocardiogram findings..."
              lang="auto"
            />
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
