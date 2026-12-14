import styles from './HusbandFields.module.css'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type MedicalTestsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function MedicalTests({ values, onFieldChange }: MedicalTestsProps) {
  const handleChange = (key: string, raw: string, kind: string = 'digits') => {
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'letters') {
      val = raw.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '')
    } else if (kind === 'alnum') {
      val = raw.replace(/[^a-zA-Z0-9\u0600-\u06FF\s-]/g, '')
    } else if (kind === 'money') {
      val = raw.replace(/[^0-9.]/g, '')
    } else if (kind === 'date') {
      val = raw.replace(/[^0-9-/]/g, '')
    } else if (kind === 'text') {
      val = raw
    } else if (kind === 'checkbox') {
      val = raw === 'true' ? 'false' : 'true'
    } else if (kind === 'decimal') {
      // Allow decimal numbers for height/weight
      val = raw.replace(/[^0-9.]/g, '')
      // Ensure only one decimal point
      const parts = val.split('.')
      if (parts.length > 2) {
        val = parts[0] + '.' + parts.slice(1).join('')
      }
    }
    onFieldChange(key, val)
  }


  return (
    <div className={styles.fieldSection}>

      {/* Previous Fertility Procedures */}
      <div className={styles.questionSeparator}><Bi>Previous Fertility Procedures:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Have you undergone IUI before?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_iuiBefore'] || ''}
            onChange={(e) => onFieldChange('husband_iuiBefore', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        {values['husband_iuiBefore'] === 'Yes' && (
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of attempts:</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['husband_iuiAttempts'] || ''}
              onChange={(e) => handleChange('husband_iuiAttempts', e.target.value)}
              placeholder="Enter number of attempts..."
              lang="auto"
            />
          </div>
        )}
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Have you undergone IVF before?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_ivfBefore'] || ''}
            onChange={(e) => onFieldChange('husband_ivfBefore', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Have you undergone a testicular biopsy/sample before?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_testicularBiopsy'] || ''}
            onChange={(e) => onFieldChange('husband_testicularBiopsy', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        {values['husband_testicularBiopsy'] === 'Yes' && (
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of times:</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['husband_biopsyTimes'] || ''}
              onChange={(e) => handleChange('husband_biopsyTimes', e.target.value)}
              placeholder="Enter number of times..."
              lang="auto"
            />
          </div>
        )}
      </div>

      {/* Ultrasound Results for Varicosity */}
      <div className={styles.questionSeparator}><Bi>Ultrasound Results for Varicosity:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Varicosity Results:</Bi></label>
          <select
            className={styles.select}
            value={values['husband_varicosity'] || ''}
            onChange={(e) => onFieldChange('husband_varicosity', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="No">{opt("No")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="grade1/(one tastes/both)">{opt("grade1/(one tastes/both)")}</option>
            <option value="grade2/(one tastes/both)">{opt("grade2/(one tastes/both)")}</option>
            <option value="grade3/(one tastes/both)">{opt("grade3/(one tastes/both)")}</option>
          </select>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Previous varicosity operation?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_varicosityOperation'] || ''}
            onChange={(e) => onFieldChange('husband_varicosityOperation', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        {values['husband_varicosityOperation'] === 'Yes' && (
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Date of operation:</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['husband_varicosityOperationDate'] || ''}
              onChange={(e) => handleChange('husband_varicosityOperationDate', e.target.value, 'date')}
              placeholder="Enter date..."
              lang="auto"
            />
          </div>
        )}
      </div>

      {/* Laboratory Tests */}
      <div className={styles.questionSeparator}><Bi>Laboratory Tests:</Bi></div>
      
      {/* Semen Analysis and Related Tests */}
      
      {/* Seminal Fluid Analysis Results */}
      <div className={styles.questionSeparator}><Bi>Seminal Fluid Analysis Results:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_semenAnalysisNormal'] === 'true'}
              onChange={(e) => onFieldChange('husband_semenAnalysisNormal', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Normal: [ ] Yes [ ] No</Bi></span>
          </label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_semenAnalysisAbnormal'] === 'true'}
              onChange={(e) => onFieldChange('husband_semenAnalysisAbnormal', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Abnormal:</Bi></span>
          </label>
        </div>
        {values['husband_semenAnalysisAbnormal'] === 'true' && (
          <>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Concentration:</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenConcentration'] || ''}
                onChange={(e) => handleChange('husband_semenConcentration', e.target.value)}
                placeholder="Enter concentration..."
                lang="auto"
              />
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Total motility:</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenTotalMotility'] || ''}
                onChange={(e) => handleChange('husband_semenTotalMotility', e.target.value)}
                placeholder="Enter total motility..."
                lang="auto"
              />
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Progressive motility:</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenProgressiveMotility'] || ''}
                onChange={(e) => handleChange('husband_semenProgressiveMotility', e.target.value)}
                placeholder="Enter progressive motility..."
                lang="auto"
              />
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Non progressive:</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenNonProgressive'] || ''}
                onChange={(e) => handleChange('husband_semenNonProgressive', e.target.value)}
                placeholder="Enter non progressive..."
                lang="auto"
              />
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Immotile:</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenImmotile'] || ''}
                onChange={(e) => handleChange('husband_semenImmotile', e.target.value)}
                placeholder="Enter immotile..."
                lang="auto"
              />
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Normal sperm: (%)</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenNormalSperm'] || ''}
                onChange={(e) => handleChange('husband_semenNormalSperm', e.target.value)}
                placeholder="Enter normal sperm %..."
                lang="auto"
              />
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Abnormal sperm: (%)</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenAbnormalSperm'] || ''}
                onChange={(e) => handleChange('husband_semenAbnormalSperm', e.target.value)}
                placeholder="Enter abnormal sperm %..."
                lang="auto"
              />
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Agglutination:</Bi></label>
              <select
                className={styles.select}
                value={values['husband_semenAgglutination'] || ''}
                onChange={(e) => onFieldChange('husband_semenAgglutination', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Positive">{opt("Positive")}</option>
                <option value="Negative">{opt("Negative")}</option>
              </select>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Pus cells:</Bi></label>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['husband_semenPusCells'] || ''}
                onChange={(e) => handleChange('husband_semenPusCells', e.target.value)}
                placeholder="Enter pus cells..."
                lang="auto"
              />
            </div>
          </>
        )}
      </div>

      {/* Seminal Fluid Culture/Sensitivity */}
      <div className={styles.questionSeparator}><Bi>Seminal Fluid Culture/Sensitivity:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Growth of bacteria</Bi></label>
          <select
            className={styles.select}
            value={values['husband_semenCultureGrowth'] || ''}
            onChange={(e) => onFieldChange('husband_semenCultureGrowth', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        {values['husband_semenCultureGrowth'] === 'Yes' && (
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
                { value: 'candidiasis', label: 'Candidiasis' }
              ].map((bacteria) => {
                const selectedBacteria = values['husband_semenCultureBacteria'] ? values['husband_semenCultureBacteria'].split(',') : []
                const isChecked = selectedBacteria.includes(bacteria.value)
                
                return (
                  <label key={bacteria.value} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      checked={isChecked}
                      onChange={(e) => {
                        const currentValues = values['husband_semenCultureBacteria'] ? values['husband_semenCultureBacteria'].split(',') : []
                        if (e.target.checked) {
                          const newValues = [...currentValues, bacteria.value]
                          onFieldChange('husband_semenCultureBacteria', newValues.join(','))
                        } else {
                          const newValues = currentValues.filter(v => v !== bacteria.value)
                          onFieldChange('husband_semenCultureBacteria', newValues.join(','))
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
                  checked={(values['husband_semenCultureBacteria'] || '').split(',').includes('Others')}
                  onChange={(e) => {
                    const currentValues = values['husband_semenCultureBacteria'] ? values['husband_semenCultureBacteria'].split(',') : []
                    if (e.target.checked) {
                      const newValues = [...currentValues, 'Others']
                      onFieldChange('husband_semenCultureBacteria', newValues.join(','))
                    } else {
                      const newValues = currentValues.filter(v => v !== 'Others')
                      onFieldChange('husband_semenCultureBacteria', newValues.join(','))
                      // Clear the other text when unchecking Others
                      onFieldChange('husband_semenCultureBacteriaOther', '')
                    }
                  }}
                />
                <span><Bi>Others</Bi></span>
              </label>
            </div>
            {(values['husband_semenCultureBacteria'] || '').split(',').includes('Others') && (
              <div className={styles.othersInputContainer}>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['husband_semenCultureBacteriaOther'] || ''}
                  onChange={(e) => onFieldChange('husband_semenCultureBacteriaOther', e.target.value)}
                  placeholder="Specify other bacterial type..."
                  lang="auto"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sensitivity Findings (Common Antibiotics) */}
      <div className={styles.questionSeparator}><Bi>Sensitivity findings: (common antibiotics)</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureAminoglycosides'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureAminoglycosides', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Aminoglycosides(AK/GN)</Bi></span>
              </label>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureFourthGen'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureFourthGen', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Fourth generation (CIP/MXF/NOR)</Bi></span>
              </label>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureGlycopeptides'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureGlycopeptides', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Glycopeptides (vancomycin)</Bi></span>
              </label>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureBetaLactam'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureBetaLactam', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Beta-lactam (IPM/MEM/AMC)</Bi></span>
              </label>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureTetracycline'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureTetracycline', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Tetracycline (DO)</Bi></span>
              </label>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureImidazolidine'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureImidazolidine', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Imidazolidine-2,4-Dione(F)</Bi></span>
              </label>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureSulpha'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureSulpha', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Sulpha group (TMP)</Bi></span>
              </label>
            </div>
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['husband_semenCultureThirdGen'] === 'true'}
                  onChange={(e) => onFieldChange('husband_semenCultureThirdGen', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Third generation (CX/CTX/CFM/CXM/FED)</Bi></span>
              </label>
            </div>
      </div>

      {/* Hormonal Profile */}
      <div className={styles.questionSeparator}><Bi>Hormonal Profile:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>FSH:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_fsh'] || ''}
            onChange={(e) => handleChange('husband_fsh', e.target.value)}
            placeholder="Enter FSH..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>LH:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_lh'] || ''}
            onChange={(e) => handleChange('husband_lh', e.target.value)}
            placeholder="Enter LH..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Serum Testosterone:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_serumTestosterone'] || ''}
            onChange={(e) => handleChange('husband_serumTestosterone', e.target.value)}
            placeholder="Enter Serum Testosterone..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Serum Prolactin:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_serumProlactin'] || ''}
            onChange={(e) => handleChange('husband_serumProlactin', e.target.value)}
            placeholder="Enter Serum Prolactin..."
            lang="auto"
          />
        </div>
      </div>

      {/* Other Laboratory Tests */}
      <div className={styles.questionSeparator}><Bi>Other Laboratory Tests:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>DNA Fragmentation Test Results: (%)</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_dnaFragmentation'] || ''}
            onChange={(e) => handleChange('husband_dnaFragmentation', e.target.value)}
            placeholder="Enter DNA fragmentation %..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Serum Vitamin D3:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_serumVitaminD3'] || ''}
            onChange={(e) => handleChange('husband_serumVitaminD3', e.target.value)}
            placeholder="Enter Serum Vitamin D3..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Hemoglobin A1c:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_hemoglobinA1c'] || ''}
            onChange={(e) => handleChange('husband_hemoglobinA1c', e.target.value)}
            placeholder="Enter Hemoglobin A1c..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Complete Blood Count (CBC):</Bi></label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={values['husband_cbcNormal'] === 'true'}
                onChange={(e) => onFieldChange('husband_cbcNormal', e.target.checked ? 'true' : 'false')}
              />
              <span><Bi>Normal</Bi></span>
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={values['husband_cbcAbnormal'] === 'true'}
                onChange={(e) => onFieldChange('husband_cbcAbnormal', e.target.checked ? 'true' : 'false')}
              />
              <span><Bi>Abnormal</Bi></span>
            </label>
          </div>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>C-Reactive Protein (CRP):</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_crp'] || ''}
            onChange={(e) => handleChange('husband_crp', e.target.value)}
            placeholder="Enter CRP..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Serum Ferritin:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_serumFerritin'] || ''}
            onChange={(e) => handleChange('husband_serumFerritin', e.target.value)}
            placeholder="Enter Serum Ferritin..."
            lang="auto"
          />
        </div>
      </div>

      {/* Urine Culture/Sensitivity Test */}
      <div className={styles.questionSeparator}><Bi>Urine Culture/Sensitivity Test:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Growth of bacteria</Bi></label>
          <select
            className={styles.select}
            value={values['husband_urineCultureGrowth'] || ''}
            onChange={(e) => onFieldChange('husband_urineCultureGrowth', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
        {values['husband_urineCultureGrowth'] === 'Yes' && (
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
                { value: 'candidiasis', label: 'Candidiasis' }
              ].map((bacteria) => {
                const selectedBacteria = values['husband_urineCultureBacteria'] ? values['husband_urineCultureBacteria'].split(',') : []
                const isChecked = selectedBacteria.includes(bacteria.value)
                
                return (
                  <label key={bacteria.value} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      checked={isChecked}
                      onChange={(e) => {
                        const currentValues = values['husband_urineCultureBacteria'] ? values['husband_urineCultureBacteria'].split(',') : []
                        if (e.target.checked) {
                          const newValues = [...currentValues, bacteria.value]
                          onFieldChange('husband_urineCultureBacteria', newValues.join(','))
                        } else {
                          const newValues = currentValues.filter(v => v !== bacteria.value)
                          onFieldChange('husband_urineCultureBacteria', newValues.join(','))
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
                  checked={(values['husband_urineCultureBacteria'] || '').split(',').includes('Others')}
                  onChange={(e) => {
                    const currentValues = values['husband_urineCultureBacteria'] ? values['husband_urineCultureBacteria'].split(',') : []
                    if (e.target.checked) {
                      const newValues = [...currentValues, 'Others']
                      onFieldChange('husband_urineCultureBacteria', newValues.join(','))
                    } else {
                      const newValues = currentValues.filter(v => v !== 'Others')
                      onFieldChange('husband_urineCultureBacteria', newValues.join(','))
                      // Clear the other text when unchecking Others
                      onFieldChange('husband_urineCultureBacteriaOther', '')
                    }
                  }}
                />
                <span><Bi>Others</Bi></span>
              </label>
            </div>
            {(values['husband_urineCultureBacteria'] || '').split(',').includes('Others') && (
              <div className={styles.othersInputContainer}>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['husband_urineCultureBacteriaOther'] || ''}
                  onChange={(e) => onFieldChange('husband_urineCultureBacteriaOther', e.target.value)}
                  placeholder="Specify other bacterial type..."
                  lang="auto"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sensitivity Findings (Common Antibiotics) */}
      <div className={styles.questionSeparator}><Bi>Sensitivity findings: (common antibiotics)</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureAminoglycosides'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureAminoglycosides', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Aminoglycosides(AK/GN)</Bi></span>
                </label>
              </div>
              <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureFourthGen'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureFourthGen', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Fourth generation (CIP/MXF/NOR)</Bi></span>
                </label>
              </div>
              <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureGlycopeptides'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureGlycopeptides', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Glycopeptides (vancomycin)</Bi></span>
                </label>
              </div>
              <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureBetaLactam'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureBetaLactam', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Beta-lactam (IPM/MEM/AMC)</Bi></span>
                </label>
              </div>
              <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureTetracycline'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureTetracycline', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Tetracycline (DO)</Bi></span>
                </label>
              </div>
              <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureImidazolidine'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureImidazolidine', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Imidazolidine-2,4-Dione(F)</Bi></span>
                </label>
              </div>
              <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureSulpha'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureSulpha', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Sulpha group (TMP)</Bi></span>
                </label>
              </div>
              <div className={styles.fieldItem}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={values['husband_urineCultureThirdGen'] === 'true'}
                    onChange={(e) => onFieldChange('husband_urineCultureThirdGen', e.target.checked ? 'true' : 'false')}
                  />
                  <span><Bi>Third generation (CX/CTX/CFM/CXM/FED)</Bi></span>
                </label>
              </div>
      </div>
    </div>
  )
}
