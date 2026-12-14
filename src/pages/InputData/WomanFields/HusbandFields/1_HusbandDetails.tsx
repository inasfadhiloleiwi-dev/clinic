import styles from './HusbandFields.module.css'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type HusbandDetailsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function HusbandDetails({ values, onFieldChange }: HusbandDetailsProps) {
  const handleChange = (key: string, raw: string, kind: string = 'text') => {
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

  const calculateBMI = (weight: string, height: string) => {
    const weightNum = parseFloat(weight || '0')
    const heightNum = parseFloat(height || '0')
    if (weightNum > 0 && heightNum > 0) {
      const bmi = (weightNum / (heightNum * heightNum)).toFixed(2)
      onFieldChange('husband_bmi', bmi)
    }
  }

  return (
    <div className={styles.fieldSection}>
      
      {/* Basic Information */}
      <div className={styles.questionSeparator}><Bi>Basic Information</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>ID Number</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_idNumber'] || ''}
            readOnly
            placeholder="Auto-generated ID number"
            lang="auto"
            style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Address</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_address'] || ''}
            onChange={(e) => handleChange('husband_address', e.target.value)}
            placeholder="Enter address..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Contact Number</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_contactNumber'] || ''}
            onChange={(e) => handleChange('husband_contactNumber', e.target.value)}
            placeholder="Enter contact number..."
            lang="auto"
          />
        </div>
      </div>

      {/* BMI Calculation */}
      <div className={styles.questionSeparator}><Bi>BMI Calculation</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Height (m)</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_height'] || ''}
            onChange={(e) => {
              handleChange('husband_height', e.target.value, 'decimal')
              calculateBMI(values['husband_weight'] || '', e.target.value)
            }}
            placeholder="Enter height in meters (e.g., 1.75)"
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Weight (kg)</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_weight'] || ''}
            onChange={(e) => {
              handleChange('husband_weight', e.target.value, 'decimal')
              calculateBMI(e.target.value, values['husband_height'] || '')
            }}
            placeholder="Enter weight in kg (e.g., 65.5)"
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>BMI (Calculated)</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_bmi'] || ''}
            onChange={(e) => handleChange('husband_bmi', e.target.value, 'decimal')}
            placeholder="Auto-calculated BMI (e.g., 21.22)"
            lang="auto"
            readOnly
          />
        </div>
      </div>

      {/* Occupation */}
      <div className={styles.questionSeparator}><Bi>Occupation:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Occupation</Bi></label>
          <select
            className={styles.select}
            value={values['husband_occupation'] || ''}
            onChange={(e) => handleChange('husband_occupation', e.target.value)}
          >
            <option value="">{opt("Select occupation")}</option>
            <option value="Soldier">{opt("Soldier")}</option>
            <option value="Government Employee">{opt("Government Employee")}</option>
            <option value="Freelancer">{opt("Freelancer")}</option>
            <option value="Other">{opt("Other")}</option>
          </select>
        </div>
        
        {/* Other Occupation */}
        {values['husband_occupation'] === 'Other' && (
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Other Occupation</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['husband_otherOccupation'] || ''}
              onChange={(e) => handleChange('husband_otherOccupation', e.target.value)}
              placeholder="Enter other occupation..."
              lang="auto"
            />
          </div>
        )}
      </div>

      {/* Socioeconomic State */}
      <div className={styles.questionSeparator}><Bi>Socioeconomic State:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Socioeconomic State (own house/rent house/with family)</Bi></label>
          <select
            className={styles.select}
            value={values['husband_socioeconomicState'] || ''}
            onChange={(e) => handleChange('husband_socioeconomicState', e.target.value)}
          >
            <option value="">{opt("Select socioeconomic state")}</option>
            <option value="own house">{opt("Own house")}</option>
            <option value="rent house">{opt("Rent house")}</option>
            <option value="with family">{opt("With family")}</option>
          </select>
        </div>
      </div>

      {/* Family Income */}
      <div className={styles.questionSeparator}><Bi>Family Income:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Family Income</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_familyIncome'] || ''}
            onChange={(e) => handleChange('husband_familyIncome', e.target.value)}
            placeholder="Enter family income..."
            lang="auto"
          />
        </div>
      </div>

      {/* Second Wife */}
      <div className={styles.questionSeparator}><Bi>Second Wife:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Does your husband have a second wife?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_secondWife'] || ''}
            onChange={(e) => handleChange('husband_secondWife', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
      </div>

      {/* Chronic Diseases */}
      <div className={styles.questionSeparator}><Bi>Chronic Diseases:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Does your husband have any chronic diseases?</Bi></label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_diabetes'] === 'true'}
              onChange={(e) => onFieldChange('husband_diabetes', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Diabetes Mellitus (DM)</Bi></span>
          </label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_hypertension'] === 'true'}
              onChange={(e) => onFieldChange('husband_hypertension', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Hypertension</Bi></span>
          </label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_kidneyDiseases'] === 'true'}
              onChange={(e) => onFieldChange('husband_kidneyDiseases', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Kidney Diseases</Bi></span>
          </label>
        </div>
      </div>
      
      {/* Other Chronic Diseases */}
      <div className={styles.questionSeparator}><Bi>Other</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Other Chronic Diseases</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_otherChronicDiseases'] || ''}
            onChange={(e) => handleChange('husband_otherChronicDiseases', e.target.value)}
            placeholder="Enter other chronic diseases..."
            lang="auto"
          />
        </div>
      </div>

      {/* Drug Use */}
      <div className={styles.questionSeparator}><Bi>Drug Use:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Does your husband use any chronic medications?</Bi></label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_insulin'] === 'true'}
              onChange={(e) => onFieldChange('husband_insulin', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Insulin</Bi></span>
          </label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_antihypertensives'] === 'true'}
              onChange={(e) => onFieldChange('husband_antihypertensives', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Antihypertensives</Bi></span>
          </label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_steroids'] === 'true'}
              onChange={(e) => onFieldChange('husband_steroids', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Steroids</Bi></span>
          </label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_statins'] === 'true'}
              onChange={(e) => onFieldChange('husband_statins', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Statins</Bi></span>
          </label>
        </div>
      </div>
      
      {/* Other Medications */}
      <div className={styles.questionSeparator}><Bi>Other</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Other Medications</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_otherMedications'] || ''}
            onChange={(e) => handleChange('husband_otherMedications', e.target.value)}
            placeholder="Enter other medications..."
            lang="auto"
          />
        </div>
      </div>
    </div>
  )
}
