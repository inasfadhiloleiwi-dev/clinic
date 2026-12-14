
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type LaboratoryTestsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function LaboratoryTests({ values, onFieldChange, expandedSections, toggleSection }: LaboratoryTestsProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw.replace(/\D/g, '') // digits only for most lab values
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('laboratoryTests')}
        aria-expanded={expandedSections.laboratoryTests}
      >
        <span><Bi>15. Laboratory Tests</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.laboratoryTests ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.laboratoryTests ? styles.expanded : ''}`}>
        {/* Ultrasound Findings for Ovary (GSE) */}
        <div className={styles.questionSeparator}><Bi>Ultrasound Findings for Ovary (GSE)</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Normal:</Bi></label>
            <div style={{ marginTop: '0.5rem' }}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['ovaryNormal'] === 'true'}
                  onChange={(e) => onFieldChange('ovaryNormal', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['ovaryNormal'] === 'false'}
                  onChange={(e) => onFieldChange('ovaryNormal', e.target.checked ? 'false' : 'true')}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>If Abnormal:</Bi></label>
            <div style={{ marginTop: '0.5rem' }}>
              <label className={styles.fieldLabel}><Bi>Follicular cyst:</Bi></label>
              <select
                className={styles.select}
                value={values['follicularCyst'] || ''}
                onChange={(e) => onFieldChange('follicularCyst', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Yes - One ovary">{opt("Yes - One ovary")}</option>
                <option value="Yes - Both ovaries">{opt("Yes - Both ovaries")}</option>
                <option value="No">{opt("No")}</option>
              </select>
              <label className={styles.fieldLabel}><Bi>Hemorrhagic cyst:</Bi></label>
              <select
                className={styles.select}
                value={values['hemorrhagicCyst'] || ''}
                onChange={(e) => onFieldChange('hemorrhagicCyst', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Yes - One ovary">{opt("Yes - One ovary")}</option>
                <option value="Yes - Both ovaries">{opt("Yes - Both ovaries")}</option>
                <option value="No">{opt("No")}</option>
              </select>
              <label className={styles.fieldLabel}><Bi>Dermoid cyst:</Bi></label>
              <select
                className={styles.select}
                value={values['dermoidCyst'] || ''}
                onChange={(e) => onFieldChange('dermoidCyst', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Yes - One ovary">{opt("Yes - One ovary")}</option>
                <option value="Yes - Both ovaries">{opt("Yes - Both ovaries")}</option>
                <option value="No">{opt("No")}</option>
              </select>
              <label className={styles.fieldLabel}><Bi>Typical PCO:</Bi></label>
              <select
                className={styles.select}
                value={values['typicalPCO'] || ''}
                onChange={(e) => onFieldChange('typicalPCO', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Yes - One ovary">{opt("Yes - One ovary")}</option>
                <option value="Yes - Both ovaries">{opt("Yes - Both ovaries")}</option>
                <option value="No">{opt("No")}</option>
              </select>
            </div>
          </div>
        </div>

        {/* CBC */}
        <div className={styles.questionSeparator}><Bi>CBC</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>WBC</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['wbc'] || ''}
              onChange={(e) => handleChange('wbc', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Lymphocytes</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['lymphocytes'] || ''}
              onChange={(e) => handleChange('lymphocytes', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Neutrophils</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['neutrophils'] || ''}
              onChange={(e) => handleChange('neutrophils', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>RBC</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['rbc'] || ''}
              onChange={(e) => handleChange('rbc', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Hb</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['hb'] || ''}
              onChange={(e) => handleChange('hb', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>PCV</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['pcv'] || ''}
              onChange={(e) => handleChange('pcv', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Platelets</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['platelets'] || ''}
              onChange={(e) => handleChange('platelets', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>ESR</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['esr'] || ''}
              onChange={(e) => handleChange('esr', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>C-RP</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['crp'] || ''}
              onChange={(e) => handleChange('crp', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
        </div>
        
        {/* Other Medical Tests */}
        <div className={styles.questionSeparator}><Bi>Other Medical Tests</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum Vitamin D3</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumVitaminD3'] || ''}
              onChange={(e) => handleChange('serumVitaminD3', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum Ferritin</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumFerritin'] || ''}
              onChange={(e) => handleChange('serumFerritin', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>H. pylori Test</Bi></label>
            <select
              className={styles.select}
              value={values['hpyloriTest'] || ''}
              onChange={(e) => onFieldChange('hpyloriTest', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>D-dimer test</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['ddimerTest'] || ''}
              onChange={(e) => handleChange('ddimerTest', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Celiac antibody</Bi></label>
            <select
              className={styles.select}
              value={values['celiacAntibody'] || ''}
              onChange={(e) => onFieldChange('celiacAntibody', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>TSB</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['tsb'] || ''}
              onChange={(e) => handleChange('tsb', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Hepatitis A</Bi></label>
            <select
              className={styles.select}
              value={values['hepatitisA'] || ''}
              onChange={(e) => onFieldChange('hepatitisA', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Hepatitis B</Bi></label>
            <select
              className={styles.select}
              value={values['hepatitisB'] || ''}
              onChange={(e) => onFieldChange('hepatitisB', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Hb.pathy</Bi></label>
            <select
              className={styles.select}
              value={values['hbpathy'] || ''}
              onChange={(e) => onFieldChange('hbpathy', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Hereditary anemia</Bi></label>
            <select
              className={styles.select}
              value={values['hereditaryAnemia'] || ''}
              onChange={(e) => onFieldChange('hereditaryAnemia', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Hb-A1c</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['hbA1c'] || ''}
              onChange={(e) => handleChange('hbA1c', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>GTT</Bi></label>
            <select
              className={styles.select}
              value={values['gtt'] || ''}
              onChange={(e) => onFieldChange('gtt', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Negative">{opt("Negative")}</option>
              <option value="Positive">{opt("Positive")}</option>
            </select>
          </div>
        </div>

        {/* Hormonal Profile */}
        <div className={styles.questionSeparator}><Bi>Hormonal Profile</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum FSH</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumFSH'] || ''}
              onChange={(e) => handleChange('serumFSH', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum LH</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumLH'] || ''}
              onChange={(e) => handleChange('serumLH', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum Prolactin</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumProlactin'] || ''}
              onChange={(e) => handleChange('serumProlactin', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum Testosterone</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumTestosterone'] || ''}
              onChange={(e) => handleChange('serumTestosterone', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum Estradiol</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumEstradiol'] || ''}
              onChange={(e) => handleChange('serumEstradiol', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
        </div>

        {/* Thyroid Function Tests */}
        <div className={styles.questionSeparator}><Bi>Thyroid Function Tests</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}>T3</label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['t3'] || ''}
              onChange={(e) => handleChange('t3', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}>T4</label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['t4'] || ''}
              onChange={(e) => handleChange('t4', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>TSH</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['tsh'] || ''}
              onChange={(e) => handleChange('tsh', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
        </div>

        {/* Autoimmune Panel */}
        <div className={styles.questionSeparator}><Bi>Autoimmune Panel</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Thyroid Peroxidase Antibodies (TPA)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['tpa'] || ''}
              onChange={(e) => handleChange('tpa', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Thyroglobulin Antibodies (TGA)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['tga'] || ''}
              onChange={(e) => handleChange('tga', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
        </div>

        {/* Other Laboratory Tests */}
        <div className={styles.questionSeparator}><Bi>Other Laboratory Tests</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum ACTH</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumACTH'] || ''}
              onChange={(e) => handleChange('serumACTH', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Serum Cortisol</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['serumCortisol'] || ''}
              onChange={(e) => handleChange('serumCortisol', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
        </div>

        {/* General Urine Examination */}
        <div className={styles.questionSeparator}><Bi>General Urine Examination</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Sugar</Bi></label>
            <select
              className={styles.select}
              value={values['urineSugar'] || ''}
              onChange={(e) => onFieldChange('urineSugar', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Albumin</Bi></label>
            <select
              className={styles.select}
              value={values['urineAlbumin'] || ''}
              onChange={(e) => onFieldChange('urineAlbumin', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Amorphous</Bi></label>
            <select
              className={styles.select}
              value={values['urineAmorphous'] || ''}
              onChange={(e) => onFieldChange('urineAmorphous', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Ca.oxalate</Bi></label>
            <select
              className={styles.select}
              value={values['urineCaOxalate'] || ''}
              onChange={(e) => onFieldChange('urineCaOxalate', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Pus cells</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['urinePusCells'] || ''}
              onChange={(e) => handleChange('urinePusCells', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>RBCs</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['urineRBCs'] || ''}
              onChange={(e) => handleChange('urineRBCs', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>CAST</Bi></label>
            <select
              className={styles.select}
              value={values['urineCAST'] || ''}
              onChange={(e) => onFieldChange('urineCAST', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Epithelial cells</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['urineEpithelialCells'] || ''}
              onChange={(e) => handleChange('urineEpithelialCells', e.target.value)}
              placeholder="Enter value..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Urobilinogen</Bi></label>
            <select
              className={styles.select}
              value={values['urineUrobilinogen'] || ''}
              onChange={(e) => onFieldChange('urineUrobilinogen', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Positive">{opt("Positive")}</option>
              <option value="Negative">{opt("Negative")}</option>
            </select>
          </div>
        </div>

        {/* Urine Culture/Sensitivity Test */}
        <div className={styles.questionSeparator}><Bi>Urine Culture/Sensitivity Test</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Growth of bacteria</Bi></label>
            <select
              className={styles.select}
              value={values['urineCultureGrowth'] || ''}
              onChange={(e) => onFieldChange('urineCultureGrowth', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          {values['urineCultureGrowth'] === 'Yes' && (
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
                  const selectedBacteria = values['urineCultureBacteria'] ? values['urineCultureBacteria'].split(',') : []
                  const isChecked = selectedBacteria.includes(bacteria.value)
                  
                  return (
                    <label key={bacteria.value} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={isChecked}
                        onChange={(e) => {
                          const currentValues = values['urineCultureBacteria'] ? values['urineCultureBacteria'].split(',') : []
                          if (e.target.checked) {
                            const newValues = [...currentValues, bacteria.value]
                            onFieldChange('urineCultureBacteria', newValues.join(','))
                          } else {
                            const newValues = currentValues.filter(v => v !== bacteria.value)
                            onFieldChange('urineCultureBacteria', newValues.join(','))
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
                    checked={(values['urineCultureBacteria'] || '').split(',').includes('Others')}
                    onChange={(e) => {
                      const currentValues = values['urineCultureBacteria'] ? values['urineCultureBacteria'].split(',') : []
                      if (e.target.checked) {
                        const newValues = [...currentValues, 'Others']
                        onFieldChange('urineCultureBacteria', newValues.join(','))
                      } else {
                        const newValues = currentValues.filter(v => v !== 'Others')
                        onFieldChange('urineCultureBacteria', newValues.join(','))
                        // Clear the other text when unchecking Others
                        onFieldChange('urineCultureBacteriaOther', '')
                      }
                    }}
                  />
                  <span><Bi>Others</Bi></span>
                </label>
              </div>
              {(values['urineCultureBacteria'] || '').split(',').includes('Others') && (
                <div className={styles.othersInputContainer}>
                  <input
                    className={styles.fieldInput}
                    type="text"
                    value={values['urineCultureBacteriaOther'] || ''}
                    onChange={(e) => onFieldChange('urineCultureBacteriaOther', e.target.value)}
                    placeholder="Specify other bacterial type..."
                    lang="auto"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sensitivity Findings (Common Antibiotics) */}
        <div className={styles.questionSeparator}><Bi>Sensitivity Findings (Common Antibiotics)</Bi></div>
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
      </div>
    </div>
  )
}
