
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type ClinicalHistorySymptomsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function ClinicalHistorySymptoms({ values, onFieldChange, expandedSections, toggleSection }: ClinicalHistorySymptomsProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'menarcheAge' || key === 'fungalInfectionsPastYear' || key === 'doctorVisitsSameIssue') {
      val = raw.replace(/\D/g, '') // digits only for ages and counts
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('clinicalHistory')}
        aria-expanded={expandedSections.clinicalHistory}
      >
        <span><Bi>12. Clinical History and Symptoms</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.clinicalHistory ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.clinicalHistory ? styles.expanded : ''}`}>
        {/* General Menstrual Information */}
        <div className={styles.questionSeparator}><Bi>General Menstrual Information</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>At what age did you experience your first menstruation (menarche)?</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['menarcheAge'] || ''}
                onChange={(e) => handleChange('menarcheAge', e.target.value)}
                placeholder="Enter age..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>years</Bi></span>
            </div>
          </div>
          
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>What is the average length of your menstrual cycle?</Bi></label>
            <select
              className={styles.select}
              value={values['menstrualCycleLength'] || ''}
              onChange={(e) => onFieldChange('menstrualCycleLength', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Less than 21 days">{opt("Less than 21 days")}</option>
              <option value="21-35 days">{opt("21-35 days")}</option>
              <option value="More than 35 days">{opt("More than 35 days")}</option>
            </select>
          </div>
          
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many days does your menstrual bleeding usually last?</Bi></label>
            <select
              className={styles.select}
              value={values['menstrualBleedingDuration'] || ''}
              onChange={(e) => onFieldChange('menstrualBleedingDuration', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="1-3 days">{opt("1-3 days")}</option>
              <option value="4-5 days">{opt("4-5 days")}</option>
              <option value="6-7 days">{opt("6-7 days")}</option>
              <option value="More than 7 days">{opt("More than 7 days")}</option>
            </select>
          </div>
          
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How would you describe your menstrual flow?</Bi></label>
            <select
              className={styles.select}
              value={values['menstrualFlowDescription'] || ''}
              onChange={(e) => onFieldChange('menstrualFlowDescription', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Light">{opt("Light")}</option>
              <option value="Moderate">{opt("Moderate")}</option>
              <option value="Heavy">{opt("Heavy")}</option>
            </select>
          </div>
        </div>

        {/* Type of Menstruation */}
        <div className={styles.questionSeparator}><Bi>Type of menstruation</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you usually have regular menstrual cycles?</Bi></label>
            <select
              className={styles.select}
              value={values['regularMenstrualCycles'] || ''}
              onChange={(e) => onFieldChange('regularMenstrualCycles', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {values['regularMenstrualCycles'] === 'No' && (
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>If irregular, what type of irregularity do you experience? (You can choose more than one)</Bi></label>
            <div className={styles.checkboxGroupGrid}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['oligomenorrhea'] === 'true'}
                  onChange={(e) => onFieldChange('oligomenorrhea', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>1. Oligomenorrhea (infrequent periods)</Bi></span>
              </label>
              
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['polymenorrhea'] === 'true'}
                  onChange={(e) => onFieldChange('polymenorrhea', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>2. Polymenorrhea (frequent periods)</Bi></span>
              </label>
              
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['amenorrhea'] === 'true'}
                  onChange={(e) => onFieldChange('amenorrhea', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>3. Amenorrhea (absence of menstruation)</Bi></span>
              </label>
              
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['menorrhagia'] === 'true'}
                  onChange={(e) => onFieldChange('menorrhagia', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>4. Menorrhagia (heavy/prolonged bleeding)</Bi></span>
              </label>
              
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['metrorrhagia'] === 'true'}
                  onChange={(e) => onFieldChange('metrorrhagia', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>5. Metrorrhagia (bleeding between periods)</Bi></span>
              </label>

              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['showOtherMenstrualInput'] === 'true'}
                  onChange={(e) => {
                    onFieldChange('showOtherMenstrualInput', e.target.checked ? 'true' : 'false')
                    if (!e.target.checked) {
                      onFieldChange('otherMenstrualIrregularity', '')
                    }
                  }}
                />
                <span><Bi>Others</Bi></span>
              </label>
            </div>
            {values['showOtherMenstrualInput'] === 'true' && (
              <div className={styles.othersInputContainer}>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['otherMenstrualIrregularity'] || ''}
                  onChange={(e) => onFieldChange('otherMenstrualIrregularity', e.target.value)}
                  placeholder="Specify other menstrual irregularity..."
                  lang="auto"
                />
              </div>
            )}
          </div>
        )}

        {/* Painful menstruation (Dysmenorrhea) */}
        <div className={styles.questionSeparator}><Bi>Painful menstruation (Dysmenorrhea)</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you experience pain during menstruation?</Bi></label>
            <select
              className={styles.select}
              value={values['experiencePainDuringMenstruation'] || ''}
              onChange={(e) => onFieldChange('experiencePainDuringMenstruation', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          
          {values['experiencePainDuringMenstruation'] === 'Yes' && (
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>If yes, how severe is your pain?</Bi></label>
              <select
                className={styles.select}
                value={values['painSeverity'] || ''}
                onChange={(e) => onFieldChange('painSeverity', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Mild (does not interfere with daily activity)">{opt("Mild (does not interfere with daily activity)")}</option>
                <option value="Moderate (interferes somewhat with daily activity)">{opt("Moderate (interferes somewhat with daily activity)")}</option>
                <option value="Severe (requires bed rest/absenteeism from school/work)">{opt("Severe (requires bed rest/absenteeism from school/work)")}</option>
              </select>
            </div>
          )}
          
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Where do you usually feel the pain? (Check all that apply)</Bi></label>
            <div className={styles.checkboxGroupGrid}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['painLocationLowerAbdomen'] === 'true'}
                  onChange={(e) => handleChange('painLocationLowerAbdomen', e.target.checked.toString())}
                />
                <span><Bi>Lower abdomen</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['painLocationLowerBack'] === 'true'}
                  onChange={(e) => handleChange('painLocationLowerBack', e.target.checked.toString())}
                />
                <span><Bi>Lower back</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['painLocationThighs'] === 'true'}
                  onChange={(e) => handleChange('painLocationThighs', e.target.checked.toString())}
                />
                <span><Bi>Thighs</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['showPainLocationOtherInput'] === 'true'}
                  onChange={(e) => {
                    handleChange('showPainLocationOtherInput', e.target.checked.toString())
                    if (!e.target.checked) {
                      handleChange('painLocationOther', '')
                    }
                  }}
                />
                <span><Bi>Others</Bi></span>
              </label>
            </div>
            {values['showPainLocationOtherInput'] === 'true' && (
              <div className={styles.othersInputContainer}>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['painLocationOther'] || ''}
                  onChange={(e) => handleChange('painLocationOther', e.target.value)}
                  placeholder="Specify other pain location..."
                  lang="auto"
                />
              </div>
            )}
          </div>
          
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>What symptoms accompany your menstrual pain?</Bi></label>
            <div className={styles.checkboxGroupGrid}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['symptomNauseaVomiting'] === 'true'}
                  onChange={(e) => handleChange('symptomNauseaVomiting', e.target.checked.toString())}
                />
                <span><Bi>Nausea/vomiting</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['symptomHeadache'] === 'true'}
                  onChange={(e) => handleChange('symptomHeadache', e.target.checked.toString())}
                />
                <span><Bi>Headache</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['symptomFatigue'] === 'true'}
                  onChange={(e) => handleChange('symptomFatigue', e.target.checked.toString())}
                />
                <span><Bi>Fatigue</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['symptomDiarrheaConstipation'] === 'true'}
                  onChange={(e) => handleChange('symptomDiarrheaConstipation', e.target.checked.toString())}
                />
                <span><Bi>Diarrhea/constipation</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['symptomDizziness'] === 'true'}
                  onChange={(e) => handleChange('symptomDizziness', e.target.checked.toString())}
                />
                <span><Bi>Dizziness</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['showSymptomOtherInput'] === 'true'}
                  onChange={(e) => {
                    handleChange('showSymptomOtherInput', e.target.checked.toString())
                    if (!e.target.checked) {
                      handleChange('symptomOther', '')
                    }
                  }}
                />
                <span><Bi>Others</Bi></span>
              </label>
            </div>
            {values['showSymptomOtherInput'] === 'true' && (
              <div className={styles.othersInputContainer}>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['symptomOther'] || ''}
                  onChange={(e) => handleChange('symptomOther', e.target.value)}
                  placeholder="Specify other symptoms..."
                  lang="auto"
                />
              </div>
            )}
          </div>
          
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How do you usually manage the pain?</Bi></label>
            <div className={styles.checkboxGroupGrid}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['managementOTCMedication'] === 'true'}
                  onChange={(e) => handleChange('managementOTCMedication', e.target.checked.toString())}
                />
                <span><Bi>Over-the-counter pain medication</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['managementPrescriptionMedication'] === 'true'}
                  onChange={(e) => handleChange('managementPrescriptionMedication', e.target.checked.toString())}
                />
                <span><Bi>Prescription medication</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['managementHotCompress'] === 'true'}
                  onChange={(e) => handleChange('managementHotCompress', e.target.checked.toString())}
                />
                <span><Bi>Hot compress/hot water bottle</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['managementRestSleep'] === 'true'}
                  onChange={(e) => handleChange('managementRestSleep', e.target.checked.toString())}
                />
                <span><Bi>Rest/sleep</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['managementExercise'] === 'true'}
                  onChange={(e) => handleChange('managementExercise', e.target.checked.toString())}
                />
                <span><Bi>Exercise</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['managementHerbalRemedies'] === 'true'}
                  onChange={(e) => handleChange('managementHerbalRemedies', e.target.checked.toString())}
                />
                <span><Bi>Herbal/traditional remedies</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['managementDoNothing'] === 'true'}
                  onChange={(e) => handleChange('managementDoNothing', e.target.checked.toString())}
                />
                <span><Bi>Do nothing</Bi></span>
              </label>
            </div>
          </div>
          
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Have you ever consulted a doctor for your menstrual pain?</Bi></label>
            <select
              className={styles.select}
              value={values['consultedDoctorForPain'] || ''}
              onChange={(e) => onFieldChange('consultedDoctorForPain', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {/* Recurrent Fungal Infections */}
        <div className={styles.questionSeparator}><Bi>Recurrent Fungal Infections</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many times have you experienced fungal infections in the past year?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['fungalInfectionsPastYear'] || ''}
              onChange={(e) => handleChange('fungalInfectionsPastYear', e.target.value)}
              placeholder="Enter number..."
              lang="auto"
            />
          </div>
        </div>

        {/* Back Pain */}
        <div className={styles.questionSeparator}><Bi>Back Pain</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you experience consistent back pain?</Bi></label>
            <select
              className={styles.select}
              value={values['consistentBackPain'] || ''}
              onChange={(e) => onFieldChange('consistentBackPain', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {/* Medical Visits */}
        <div className={styles.questionSeparator}><Bi>Medical Visits</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many times have you visited a doctor for the same issue before?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['doctorVisitsSameIssue'] || ''}
              onChange={(e) => handleChange('doctorVisitsSameIssue', e.target.value)}
              placeholder="Enter number..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Did you use the same treatment as before?</Bi></label>
            <select
              className={styles.select}
              value={values['sameTreatmentAsBefore'] || ''}
              onChange={(e) => onFieldChange('sameTreatmentAsBefore', e.target.value)}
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
