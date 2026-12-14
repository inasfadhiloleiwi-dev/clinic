
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type PhysicalMeasurementsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function PhysicalMeasurements({ values, onFieldChange, expandedSections, toggleSection }: PhysicalMeasurementsProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'weight' || key === 'height') {
      // Allow numbers and decimal point
      val = raw.replace(/[^0-9.]/g, '')
    } else {
      // Allow numbers only
      val = raw.replace(/\D/g, '')
    }
    onFieldChange(key, val)
    
    // Auto-calculate BMI when weight or height changes
    if (key === 'weight' || key === 'height') {
      const weight = key === 'weight' ? val : values['weight'] || ''
      const height = key === 'height' ? val : values['height'] || ''
      
      if (weight && height) {
        const weightNum = parseFloat(weight)
        const heightNum = parseFloat(height)
        
        if (!isNaN(weightNum) && !isNaN(heightNum) && heightNum > 0) {
          // Height is already in meters, no conversion needed
          // Calculate BMI: weight (kg) / height (m)²
          const bmi = weightNum / (heightNum * heightNum)
          // Round to 1 decimal place
          const bmiRounded = Math.round(bmi * 10) / 10
          onFieldChange('bmi', bmiRounded.toString())
        }
      }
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
        {/* Physical Measurements */}
        <div className={styles.questionSeparator}><Bi>Physical Measurements</Bi></div>
        <div className={styles.fieldGrid}>
          {/* Height */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Height (m)</Bi></label>
            <input
              className={styles.fieldInput}
              type="number"
              step="0.01"
              value={values['height'] || ''}
              onChange={(e) => handleChange('height', e.target.value)}
              placeholder="Enter height in meters..."
              lang="auto"
            />
          </div>
          
          {/* Weight */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Weight (kg)</Bi></label>
            <input
              className={styles.fieldInput}
              type="number"
              step="0.01"
              value={values['weight'] || ''}
              onChange={(e) => handleChange('weight', e.target.value)}
              placeholder="Enter weight in kg..."
              lang="auto"
            />
          </div>
          
          {/* BMI */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>BMI (Calculated)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['bmi'] || ''}
              placeholder="Auto-calculated BMI..."
              lang="auto"
              readOnly
              style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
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
          
          {/* Pulse */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Pulse</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="number"
                value={values['pulse'] || ''}
                onChange={(e) => handleChange('pulse', e.target.value)}
                placeholder="Enter pulse..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>bpm</Bi></span>
            </div>
          </div>
          
          {/* Temperature */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Temperature</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="number"
                step="0.1"
                value={values['temperature'] || ''}
                onChange={(e) => handleChange('temperature', e.target.value)}
                placeholder="Enter temperature..."
                lang="auto"
              />
              <span className={styles.unit}>°C</span>
            </div>
          </div>
          
          {/* Respiratory Rate */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Respiratory Rate</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="number"
                value={values['respiratoryRate'] || ''}
                onChange={(e) => handleChange('respiratoryRate', e.target.value)}
                placeholder="Enter respiratory rate..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>/min</Bi></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
