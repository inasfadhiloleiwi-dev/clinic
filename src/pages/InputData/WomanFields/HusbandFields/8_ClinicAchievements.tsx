import styles from './HusbandFields.module.css'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type ClinicAchievementsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function ClinicAchievements({ values, onFieldChange }: ClinicAchievementsProps) {
  const handleChange = (key: string, raw: string) => {
    // For this section, all fields are text type
    onFieldChange(key, raw)
  }

  return (
    <div className={styles.fieldSection}>
      
      {/* Initial Question */}
      <div className={styles.questionSeparator}><Bi>Was the patient treated for infertility in our clinic?</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Treatment Status:</Bi></label>
          <select
            className={styles.select}
            value={values['husband_infertilityTreatmentStatus'] || ''}
            onChange={(e) => handleChange('husband_infertilityTreatmentStatus', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
      </div>

      {/* Only show the following sections if treatment was provided */}
      {values['husband_infertilityTreatmentStatus'] === 'Yes' && (
        <>
          {/* Primary Infertility Section */}
          <div className={styles.questionSeparator}><Bi>Primary Infertility:</Bi></div>
          <div className={styles.fieldGrid}>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>How many years had the patient been unable to get pregnant before visiting our clinic?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_primaryInfertilityYears'] || ''}
                onChange={(e) => handleChange('husband_primaryInfertilityYears', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Less than 1 year">{opt("Less than 1 year")}</option>
                <option value="1-3 years">{opt("1-3 years")}</option>
                <option value="3-5 years">{opt("3-5 years")}</option>
                <option value="More than 5 years">{opt("More than 5 years")}</option>
              </select>
            </div>
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>How long did it take to achieve pregnancy after visiting clinic or starting treatment?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_primaryInfertilityPregnancyTime'] || ''}
                onChange={(e) => handleChange('husband_primaryInfertilityPregnancyTime', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Less than 6 months">{opt("Less than 6 months")}</option>
                <option value="6-12 months">{opt("6-12 months")}</option>
                <option value="More than 12 months">{opt("More than 12 months")}</option>
              </select>
            </div>
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>What treatment method was provided?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_primaryInfertilityTreatmentMethod'] || ''}
                onChange={(e) => handleChange('husband_primaryInfertilityTreatmentMethod', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Medication">{opt("Medication")}</option>
                <option value="Surgical intervention">{opt("Surgical intervention")}</option>
                <option value="Intrauterine Insemination (IUI)">{opt("Intrauterine Insemination (IUI)")}</option>
                <option value="In Vitro Fertilization (IVF)">{opt("In Vitro Fertilization (IVF)")}</option>
                <option value="Other">{opt("Other (specify)")}</option>
              </select>
            </div>
            
            {values['husband_primaryInfertilityTreatmentMethod'] === 'Other' && (
              <div className={styles.fieldItem}>
                <label className={styles.fieldLabel}><Bi>Specify other treatment method:</Bi></label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['husband_primaryInfertilityTreatmentOther'] || ''}
                  onChange={(e) => handleChange('husband_primaryInfertilityTreatmentOther', e.target.value)}
                  placeholder="Enter other treatment method..."
                  lang="auto"
                />
              </div>
            )}
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>What was the treatment outcome?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_primaryInfertilityOutcome'] || ''}
                onChange={(e) => handleChange('husband_primaryInfertilityOutcome', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Successful pregnancy achieved">{opt("Successful pregnancy achieved")}</option>
                <option value="No pregnancy">{opt("No pregnancy")}</option>
                <option value="Ongoing treatment">{opt("Ongoing treatment")}</option>
              </select>
            </div>
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Was the pregnancy carried to live birth?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_primaryInfertilityLiveBirth'] || ''}
                onChange={(e) => handleChange('husband_primaryInfertilityLiveBirth', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Yes">{opt("Yes")}</option>
                <option value="No">{opt("No (specify reason)")}</option>
              </select>
            </div>
            
            {values['husband_primaryInfertilityLiveBirth'] === 'No' && (
              <div className={styles.fieldItem}>
                <label className={styles.fieldLabel}><Bi>Reason for not carrying to live birth:</Bi></label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['husband_primaryInfertilityLiveBirthReason'] || ''}
                  onChange={(e) => handleChange('husband_primaryInfertilityLiveBirthReason', e.target.value)}
                  placeholder="e.g., miscarriage, ectopic, etc."
                  lang="auto"
                />
              </div>
            )}
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Additional notes / patient story (optional):</Bi></label>
              <textarea
                className={styles.textarea}
                value={values['husband_primaryInfertilityNotes'] || ''}
                onChange={(e) => handleChange('husband_primaryInfertilityNotes', e.target.value)}
                placeholder="Enter additional notes or patient story..."
                rows={3}
                lang="auto"
              />
            </div>
          </div>

          {/* Secondary Infertility Section */}
          <div className={styles.questionSeparator}><Bi>Secondary Infertility:</Bi></div>
          <div className={styles.fieldGrid}>
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>How many years had the patient been unable to get pregnant before visiting our clinic?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_secondaryInfertilityYears'] || ''}
                onChange={(e) => handleChange('husband_secondaryInfertilityYears', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Less than 1 year">{opt("Less than 1 year")}</option>
                <option value="1-3 years">{opt("1-3 years")}</option>
                <option value="3-5 years">{opt("3-5 years")}</option>
                <option value="More than 5 years">{opt("More than 5 years")}</option>
              </select>
            </div>
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>How long did it take to achieve pregnancy after visiting clinic or starting treatment?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_secondaryInfertilityPregnancyTime'] || ''}
                onChange={(e) => handleChange('husband_secondaryInfertilityPregnancyTime', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Less than 6 months">{opt("Less than 6 months")}</option>
                <option value="6-12 months">{opt("6-12 months")}</option>
                <option value="More than 12 months">{opt("More than 12 months")}</option>
              </select>
            </div>
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>What treatment method was provided?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_secondaryInfertilityTreatmentMethod'] || ''}
                onChange={(e) => handleChange('husband_secondaryInfertilityTreatmentMethod', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Medication">{opt("Medication")}</option>
                <option value="Surgical intervention">{opt("Surgical intervention")}</option>
                <option value="Intrauterine Insemination (IUI)">{opt("Intrauterine Insemination (IUI)")}</option>
                <option value="In Vitro Fertilization (IVF)">{opt("In Vitro Fertilization (IVF)")}</option>
                <option value="Other">{opt("Other (specify)")}</option>
              </select>
            </div>
            
            {values['husband_secondaryInfertilityTreatmentMethod'] === 'Other' && (
              <div className={styles.fieldItem}>
                <label className={styles.fieldLabel}><Bi>Specify other treatment method:</Bi></label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['husband_secondaryInfertilityTreatmentOther'] || ''}
                  onChange={(e) => handleChange('husband_secondaryInfertilityTreatmentOther', e.target.value)}
                  placeholder="Enter other treatment method..."
                  lang="auto"
                />
              </div>
            )}
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>What was the treatment outcome?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_secondaryInfertilityOutcome'] || ''}
                onChange={(e) => handleChange('husband_secondaryInfertilityOutcome', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Successful pregnancy achieved">{opt("Successful pregnancy achieved")}</option>
                <option value="No pregnancy">{opt("No pregnancy")}</option>
                <option value="Ongoing treatment">{opt("Ongoing treatment")}</option>
              </select>
            </div>
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Was the pregnancy carried to live birth?</Bi></label>
              <select
                className={styles.select}
                value={values['husband_secondaryInfertilityLiveBirth'] || ''}
                onChange={(e) => handleChange('husband_secondaryInfertilityLiveBirth', e.target.value)}
              >
                <option value="">{opt("Select option")}</option>
                <option value="Yes">{opt("Yes")}</option>
                <option value="No">{opt("No (specify reason)")}</option>
              </select>
            </div>
            
            {values['husband_secondaryInfertilityLiveBirth'] === 'No' && (
              <div className={styles.fieldItem}>
                <label className={styles.fieldLabel}><Bi>Reason for not carrying to live birth:</Bi></label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['husband_secondaryInfertilityLiveBirthReason'] || ''}
                  onChange={(e) => handleChange('husband_secondaryInfertilityLiveBirthReason', e.target.value)}
                  placeholder="e.g., miscarriage, ectopic, etc."
                  lang="auto"
                />
              </div>
            )}
            
            <div className={styles.fieldItem}>
              <label className={styles.fieldLabel}><Bi>Additional notes / patient story (optional):</Bi></label>
              <textarea
                className={styles.textarea}
                value={values['husband_secondaryInfertilityNotes'] || ''}
                onChange={(e) => handleChange('husband_secondaryInfertilityNotes', e.target.value)}
                placeholder="Enter additional notes or patient story..."
                rows={3}
                lang="auto"
              />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
