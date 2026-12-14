
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type DietaryHabitsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function DietaryHabits({ values, onFieldChange, expandedSections, toggleSection }: DietaryHabitsProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw.replace(/\D/g, '') // digits only for most dietary fields
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('dietaryHabits')}
        aria-expanded={expandedSections.dietaryHabits}
      >
        <span><Bi>9. Dietary Habits</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.dietaryHabits ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.dietaryHabits ? styles.expanded : ''}`}>
        {/* Fruits and Vegetables */}
        <div className={styles.questionSeparator}><Bi>Fruits and Vegetables</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many servings of fruits do you eat daily?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['fruitsDaily'] || ''}
              onChange={(e) => handleChange('fruitsDaily', e.target.value)}
              placeholder="Enter number of servings..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many servings of vegetables do you eat daily?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['vegetablesDaily'] || ''}
              onChange={(e) => handleChange('vegetablesDaily', e.target.value)}
              placeholder="Enter number of servings..."
              lang="auto"
            />
          </div>
        </div>

        {/* Fast Food Consumption */}
        <div className={styles.questionSeparator}><Bi>Fast Food Consumption</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How often do you consume fast food daily?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['fastFoodDaily'] || ''}
              onChange={(e) => handleChange('fastFoodDaily', e.target.value)}
              placeholder="Enter frequency..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How often do you consume fast food weekly?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['fastFoodWeekly'] || ''}
              onChange={(e) => handleChange('fastFoodWeekly', e.target.value)}
              placeholder="Enter frequency..."
              lang="auto"
            />
          </div>
        </div>

        {/* Snack and Candy Consumption */}
        <div className={styles.questionSeparator}><Bi>Snack and Candy Consumption</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How often do you eat snacks or candy per day?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['snacksPerDay'] || ''}
              onChange={(e) => handleChange('snacksPerDay', e.target.value)}
              placeholder="Enter frequency..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How often do you eat snacks or candy per week?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['snacksPerWeek'] || ''}
              onChange={(e) => handleChange('snacksPerWeek', e.target.value)}
              placeholder="Enter frequency..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Snack frequency unit</Bi></label>
            <select
              className={styles.select}
              value={values['snackFrequency'] || ''}
              onChange={(e) => onFieldChange('snackFrequency', e.target.value)}
            >
              <option value="">{opt("Select unit")}</option>
              <option value="per day">{opt("per day")}</option>
              <option value="per week">{opt("per week")}</option>
            </select>
          </div>
        </div>

        {/* Caffeine Drinks */}
        <div className={styles.questionSeparator}><Bi>Caffeine Drinks</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many tea drinks do you consume daily?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['teaDaily'] || ''}
              onChange={(e) => handleChange('teaDaily', e.target.value)}
              placeholder="Enter number of drinks..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many coffee drinks do you consume weekly?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['coffeeWeekly'] || ''}
              onChange={(e) => handleChange('coffeeWeekly', e.target.value)}
              placeholder="Enter number of drinks..."
              lang="auto"
            />
          </div>
        </div>

        {/* Meat Consumption */}
        <div className={styles.questionSeparator}><Bi>Meat Consumption</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many days per week do you eat Red Meat?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['redMeatDays'] || ''}
              onChange={(e) => handleChange('redMeatDays', e.target.value)}
              placeholder="Enter number of days..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many days per week do you eat White Meat?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['whiteMeatDays'] || ''}
              onChange={(e) => handleChange('whiteMeatDays', e.target.value)}
              placeholder="Enter number of days..."
              lang="auto"
            />
          </div>
        </div>

        {/* Carbohydrate Intake */}
        <div className={styles.questionSeparator}><Bi>Carbohydrate Intake (Rice/Bread)</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many meals per day include rice or bread?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['carbohydrateMeals'] || ''}
              onChange={(e) => handleChange('carbohydrateMeals', e.target.value)}
              placeholder="Enter number of meals..."
              lang="auto"
            />
          </div>
        </div>

        {/* Nutritional Supplements */}
        <div className={styles.questionSeparator}><Bi>Nutritional Supplements</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you use any nutritional supplements?</Bi></label>
            <select
              className={styles.select}
              value={values['nutritionalSupplements'] || ''}
              onChange={(e) => onFieldChange('nutritionalSupplements', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Supplement types (vit D3/iron/multi vits)</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['supplementTypes'] || ''}
              onChange={(e) => onFieldChange('supplementTypes', e.target.value)}
              placeholder="Enter supplement types..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Are these supplements prescribed by doctor?</Bi></label>
            <select
              className={styles.select}
              value={values['supplementsPrescribed'] || ''}
              onChange={(e) => onFieldChange('supplementsPrescribed', e.target.value)}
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
