
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type GeneralInformationProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const GENERAL_FIELDS = [
  { key: 'idNumber', label: 'ID Number', kind: 'text' },
  { key: 'name', label: 'Name', kind: 'letters' },
  { key: 'date', label: 'Date', kind: 'date' },
  { key: 'address', label: 'Address', kind: 'text' },
  { key: 'contactNumber', label: 'Contact Number for Father or Mother', kind: 'text' },
  { key: 'childAge', label: 'Child\'s Age', kind: 'digits' },
  { key: 'gender', label: 'Gender', kind: 'select', options: ['Male', 'Female'] },
  { key: 'bmi', label: 'BMI', kind: 'digits' },
  { key: 'height', label: 'Height', kind: 'money', unit: 'm' },
  { key: 'weight', label: 'Weight', kind: 'money', unit: 'kg' },
  { key: 'bloodPressureSystolic', label: 'Blood Pressure Systolic', kind: 'digits' },
  { key: 'bloodPressureDiastolic', label: 'Blood Pressure Diastolic', kind: 'digits' },
  { key: 'motherOccupation', label: 'Mother\'s Occupation', kind: 'select', options: ['Employee', 'Unemployed'] },
  { key: 'fatherOccupation', label: 'Father\'s Occupation', kind: 'select', options: ['Employee', 'Unemployed'] },
  { key: 'socioeconomicState', label: 'Socioeconomic State', kind: 'select', options: ['own house', 'rent house', 'with family'] },
  { key: 'familyIncome', label: 'Family Income', kind: 'money' },
  { key: 'isOrphaned', label: 'Is the child orphaned?', kind: 'select', options: ['Yes (Mother / Father)', 'No'] },
  { key: 'livesWithGrandparents', label: 'Do they live with grandparents?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'childSequenceInFamily', label: 'Child\'s Sequence in Family', kind: 'digits' },
  { key: 'numberOfSiblings', label: 'Number of Brothers and Sisters', kind: 'digits' },
]

export default function GeneralInformation({ values, onFieldChange, isExpanded, onToggle }: GeneralInformationProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = GENERAL_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'letters') {
      val = raw.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '')
    } else if (kind === 'money') {
      val = raw.replace(/[^0-9.]/g, '')
    } else if (kind === 'date') {
      val = raw.replace(/[^0-9-/]/g, '')
    } else if (kind === 'text' || kind === 'select') {
      val = raw
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <span><Bi>1. General Information</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* ID Number */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[0].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[0].key] || ''}
              readOnly
              placeholder="Auto-generated ID number"
              lang="auto"
              style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
            />
          </div>

          {/* Name */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[1].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[1].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[1].key, e.target.value)}
              placeholder="Enter name..."
              lang="auto"
            />
          </div>

          {/* Date */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[2].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="date"
              value={values[GENERAL_FIELDS[2].key] || new Date().toISOString().split('T')[0]}
              onChange={(e) => handleChange(GENERAL_FIELDS[2].key, e.target.value)}
              lang="auto"
            />
          </div>

          {/* Address */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[3].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[3].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[3].key, e.target.value)}
              placeholder="Enter address..."
              lang="auto"
            />
          </div>

          {/* Contact Number for Father or Mother */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[4].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[4].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[4].key, e.target.value)}
              placeholder="Enter contact number..."
              lang="auto"
            />
          </div>

          {/* Child's Age */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[5].label}</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values[GENERAL_FIELDS[5].key] || ''}
                onChange={(e) => handleChange(GENERAL_FIELDS[5].key, e.target.value)}
                placeholder="Enter age..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>{GENERAL_FIELDS[5].unit}</Bi></span>
            </div>
          </div>

          {/* Gender */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[6].label}</Bi></label>
            <select
              className={styles.select}
              value={values[GENERAL_FIELDS[6].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[6].key, e.target.value)}
            >
              <option value="">{opt("Select gender")}</option>
              {GENERAL_FIELDS[6].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* BMI Calculation */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Height (m)</Bi></label>
            <input
              className={styles.fieldInput}
              type="number"
              step="0.01"
              value={values['height'] || ''}
              onChange={(e) => {
                handleChange('height', e.target.value);
                // Auto-calculate BMI when height changes
                const weight = parseFloat(values['weight'] || '0');
                const height = parseFloat(e.target.value || '0');
                if (weight > 0 && height > 0) {
                  const bmi = weight / (height * height);
                  const bmiRounded = Math.round(bmi * 10) / 10;
                  onFieldChange('bmi', bmiRounded.toString());
                }
              }}
              placeholder="Enter height in meters..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Weight (kg)</Bi></label>
            <input
              className={styles.fieldInput}
              type="number"
              step="0.01"
              value={values['weight'] || ''}
              onChange={(e) => {
                handleChange('weight', e.target.value);
                // Auto-calculate BMI when weight changes
                const weight = parseFloat(e.target.value || '0');
                const height = parseFloat(values['height'] || '0');
                if (weight > 0 && height > 0) {
                  const bmi = weight / (height * height);
                  const bmiRounded = Math.round(bmi * 10) / 10;
                  onFieldChange('bmi', bmiRounded.toString());
                }
              }}
              placeholder="Enter weight in kg..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>BMI (Calculated)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[7].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[7].key, e.target.value)}
              placeholder="Auto-calculated BMI..."
              lang="auto"
              readOnly
            />
          </div>

          {/* Blood Pressure */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Blood Pressure</Bi></label>
            <div className={styles.bloodPressureGroup}>
              <input
                className={styles.fieldInput}
                type="number"
                value={values['bloodPressureSystolic'] || ''}
                onChange={(e) => handleChange('bloodPressureSystolic', e.target.value)}
                placeholder="Systolic"
                lang="auto"
              />
              <span className={styles.bloodPressureSeparator}>/</span>
              <input
                className={styles.fieldInput}
                type="number"
                value={values['bloodPressureDiastolic'] || ''}
                onChange={(e) => handleChange('bloodPressureDiastolic', e.target.value)}
                placeholder="Diastolic"
                lang="auto"
              />
              <span className={styles.unit}><Bi>mmHg</Bi></span>
            </div>
          </div>

          {/* Child's Sequence in Family */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[18].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[18].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[18].key, e.target.value)}
              placeholder="Enter sequence..."
              lang="auto"
            />
          </div>

          {/* Number of Brothers and Sisters */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[19].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[19].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[19].key, e.target.value)}
              placeholder="Enter number..."
              lang="auto"
            />
          </div>
        </div>

        {/* Parents' Occupations */}
        <div className={styles.questionSeparator}><Bi>Parents' Occupations</Bi></div>
        <div className={styles.fieldGrid}>
          {/* Mother's Occupation */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[12].label}</Bi></label>
            <select
              className={styles.select}
              value={values[GENERAL_FIELDS[12].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[12].key, e.target.value)}
            >
              <option value="">{opt("Select occupation")}</option>
              {GENERAL_FIELDS[12].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Father's Occupation */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[13].label}</Bi></label>
            <select
              className={styles.select}
              value={values[GENERAL_FIELDS[13].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[13].key, e.target.value)}
            >
              <option value="">{opt("Select occupation")}</option>
              {GENERAL_FIELDS[13].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Family Information */}
        <div className={styles.questionSeparator}><Bi>Family Information</Bi></div>
        <div className={styles.fieldGrid}>
          {/* Socioeconomic State */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[14].label}</Bi></label>
            <select
              className={styles.select}
              value={values[GENERAL_FIELDS[14].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[14].key, e.target.value)}
            >
              <option value="">{opt("Select socioeconomic state")}</option>
              {GENERAL_FIELDS[14].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Family Income */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[15].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[GENERAL_FIELDS[15].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[15].key, e.target.value)}
              placeholder="Enter family income..."
              lang="auto"
            />
          </div>

          {/* Is the child orphaned? */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[16].label}</Bi></label>
            <select
              className={styles.select}
              value={values[GENERAL_FIELDS[16].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[16].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {GENERAL_FIELDS[16].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Do they live with grandparents? */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{GENERAL_FIELDS[17].label}</Bi></label>
            <select
              className={styles.select}
              value={values[GENERAL_FIELDS[17].key] || ''}
              onChange={(e) => handleChange(GENERAL_FIELDS[17].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {GENERAL_FIELDS[17].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
