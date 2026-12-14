
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type NutritionalAssessmentProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function NutritionalAssessment({ values, onFieldChange, expandedSections, toggleSection }: NutritionalAssessmentProps) {
  const handleChange = (key: string, raw: string) => {
    onFieldChange(key, raw)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('nutritionalAssessment')}
        aria-expanded={expandedSections.nutritionalAssessment}
      >
        <span><Bi>7. Nutritional Assessment</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.nutritionalAssessment ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.nutritionalAssessment ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          
          {/* Weight loss */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Weight loss in the last 6 months</Bi></label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="weightLoss"
                  value="Yes"
                  checked={values['weightLoss'] === 'Yes'}
                  onChange={(e) => handleChange('weightLoss', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="weightLoss"
                  value="No"
                  checked={values['weightLoss'] === 'No'}
                  onChange={(e) => handleChange('weightLoss', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Weight loss amount */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Weight loss amount (kg)</Bi></label>
            <div className={styles.inputWithUnit}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['weightLossAmount'] || ''}
                onChange={(e) => handleChange('weightLossAmount', e.target.value)}
                placeholder="Enter weight loss amount..."
                lang="auto"
              />
              <span className={styles.unit}><Bi>kg</Bi></span>
            </div>
          </div>
          
          {/* Appetite */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Appetite</Bi></label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="appetite"
                  value="Good"
                  checked={values['appetite'] === 'Good'}
                  onChange={(e) => handleChange('appetite', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Good</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="appetite"
                  value="Poor"
                  checked={values['appetite'] === 'Poor'}
                  onChange={(e) => handleChange('appetite', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Poor</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="appetite"
                  value="Variable"
                  checked={values['appetite'] === 'Variable'}
                  onChange={(e) => handleChange('appetite', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Variable</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Number of meals per day */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of meals per day</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfMealsPerDay'] || ''}
              onChange={(e) => handleChange('numberOfMealsPerDay', e.target.value)}
              placeholder="Enter number of meals..."
              lang="auto"
            />
          </div>
          
          {/* Daily fruit/vegetable servings */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Daily fruit/vegetable servings</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['dailyFruitVegetableServings'] || ''}
              onChange={(e) => handleChange('dailyFruitVegetableServings', e.target.value)}
              placeholder="Enter number of servings..."
              lang="auto"
            />
          </div>
          
          {/* Protein intake */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Protein intake</Bi></label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="proteinIntake"
                  value="Adequate"
                  checked={values['proteinIntake'] === 'Adequate'}
                  onChange={(e) => handleChange('proteinIntake', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Adequate</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="proteinIntake"
                  value="Inadequate"
                  checked={values['proteinIntake'] === 'Inadequate'}
                  onChange={(e) => handleChange('proteinIntake', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Inadequate</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Nutritional supplements */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Nutritional supplements</Bi></label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="nutritionalSupplements"
                  value="Yes"
                  checked={values['nutritionalSupplements'] === 'Yes'}
                  onChange={(e) => handleChange('nutritionalSupplements', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="nutritionalSupplements"
                  value="No"
                  checked={values['nutritionalSupplements'] === 'No'}
                  onChange={(e) => handleChange('nutritionalSupplements', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Supplement type */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Supplement type</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['supplementType'] || ''}
              onChange={(e) => handleChange('supplementType', e.target.value)}
              placeholder="Enter supplement type..."
              lang="auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
