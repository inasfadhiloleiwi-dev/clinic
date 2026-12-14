
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'

type PhysicalMeasurementsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function PhysicalMeasurements({ values, onFieldChange, expandedSections, toggleSection }: PhysicalMeasurementsProps) {
  const handleChange = (key: string, raw: string) => {
    // Allow digits and decimal points for measurements
    let val = raw.replace(/[^\d.]/g, '')
    // Ensure only one decimal point
    const parts = val.split('.')
    if (parts.length > 2) {
      val = parts[0] + '.' + parts.slice(1).join('')
    }
    onFieldChange(key, val)
  }

  const calculateBMI = (weight: string, height: string) => {
    const weightNum = parseFloat(weight || '0')
    const heightNum = parseFloat(height || '0')
    if (weightNum > 0 && heightNum > 0) {
      const bmi = (weightNum / (heightNum * heightNum)).toFixed(2)
      onFieldChange('bmi', bmi)
    }
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('physicalMeasurements')}
        aria-expanded={expandedSections.physicalMeasurements}
      >
        <span><Bi>2. Physical Measurements</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.physicalMeasurements ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.physicalMeasurements ? styles.expanded : ''}`}>
        {/* BMI Calculation */}
        <div className={styles.questionSeparator}><Bi>BMI Calculation</Bi></div>
        <div className={styles.fieldGrid}>
                     <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Height (m)</Bi></label>
             <input
               className={styles.fieldInput}
               type="text"
               value={values['height'] || ''}
               onChange={(e) => {
                 handleChange('height', e.target.value)
                 calculateBMI(values['weight'] || '', e.target.value)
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
               value={values['weight'] || ''}
               onChange={(e) => {
                 handleChange('weight', e.target.value)
                 calculateBMI(e.target.value, values['height'] || '')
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
               value={values['bmi'] || ''}
               onChange={(e) => handleChange('bmi', e.target.value)}
               placeholder="Auto-calculated BMI (e.g., 21.22)"
               lang="auto"
               readOnly
             />
           </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Blood Pressure</Bi></label>
            <div className={styles.bloodPressureContainer}>
              <input
                className={styles.bloodPressureInput}
                type="text"
                value={values['bloodPressureSystolic'] || ''}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '')
                  onFieldChange('bloodPressureSystolic', val)
                }}
                placeholder="Systolic"
                lang="auto"
              />
              <span className={styles.bloodPressureSeparator}>/</span>
              <input
                className={styles.bloodPressureInput}
                type="text"
                value={values['bloodPressureDiastolic'] || ''}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '')
                  onFieldChange('bloodPressureDiastolic', val)
                }}
                placeholder="Diastolic"
                lang="auto"
              />
              <span className={styles.bloodPressureUnit}><Bi>mmHg</Bi></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
