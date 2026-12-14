import styles from './HusbandFields.module.css'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type DietaryHabitsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function DietaryHabits({ values, onFieldChange }: DietaryHabitsProps) {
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
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      
      {/* Fruits and Vegetables */}
      <div className={styles.questionSeparator}><Bi>Fruits and Vegetables:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many servings of fruits do you eat daily?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_fruitsDaily'] || ''}
            onChange={(e) => handleChange('husband_fruitsDaily', e.target.value)}
            placeholder="Enter number of servings..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many servings of vegetables do you eat daily?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_vegetablesDaily'] || ''}
            onChange={(e) => handleChange('husband_vegetablesDaily', e.target.value)}
            placeholder="Enter number of servings..."
            lang="auto"
          />
        </div>
      </div>

      {/* Fast Food Consumption */}
      <div className={styles.questionSeparator}><Bi>Fast Food Consumption:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How often do you consume fast food?</Bi></label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Daily: ____ times</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_fastFoodDaily'] || ''}
            onChange={(e) => handleChange('husband_fastFoodDaily', e.target.value)}
            placeholder="Enter times..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Weekly: ____ times</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_fastFoodWeekly'] || ''}
            onChange={(e) => handleChange('husband_fastFoodWeekly', e.target.value)}
            placeholder="Enter times..."
            lang="auto"
          />
        </div>
      </div>

      {/* Snack and Candy Consumption */}
      <div className={styles.questionSeparator}><Bi>Snack and Candy Consumption:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How often do you eat snacks or candy? ____ times per day/week (circle one)</Bi></label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Per day:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_snacksPerDay'] || ''}
            onChange={(e) => handleChange('husband_snacksPerDay', e.target.value)}
            placeholder="Enter times per day..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Per week:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_snacksPerWeek'] || ''}
            onChange={(e) => handleChange('husband_snacksPerWeek', e.target.value)}
            placeholder="Enter times per week..."
            lang="auto"
          />
        </div>
      </div>

      {/* Caffeine Drinks */}
      <div className={styles.questionSeparator}><Bi>Caffeine Drinks:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many tea drinks do you consume daily?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_teaDaily'] || ''}
            onChange={(e) => handleChange('husband_teaDaily', e.target.value)}
            placeholder="Enter number of drinks..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many coffee drinks do you consume weekly?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_coffeeWeekly'] || ''}
            onChange={(e) => handleChange('husband_coffeeWeekly', e.target.value)}
            placeholder="Enter number of drinks..."
            lang="auto"
          />
        </div>
      </div>

      {/* Meat Consumption */}
      <div className={styles.questionSeparator}><Bi>Meat Consumption:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many days per week do you eat:</Bi></label>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Red Meat: ____ days</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_redMeatDays'] || ''}
            onChange={(e) => handleChange('husband_redMeatDays', e.target.value)}
            placeholder="Enter days..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>White Meat: ____ days</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_whiteMeatDays'] || ''}
            onChange={(e) => handleChange('husband_whiteMeatDays', e.target.value)}
            placeholder="Enter days..."
            lang="auto"
          />
        </div>
      </div>

      {/* Carbohydrate Intake */}
      <div className={styles.questionSeparator}><Bi>Carbohydrate Intake (Rice/Bread):</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>How many meals per day include rice or bread?</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_carbohydrateMeals'] || ''}
            onChange={(e) => handleChange('husband_carbohydrateMeals', e.target.value)}
            placeholder="Enter number of meals..."
            lang="auto"
          />
        </div>
      </div>

      {/* Nutritional Supplements */}
      <div className={styles.questionSeparator}><Bi>Nutritional Supplements:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you use any nutritional supplements?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_nutritionalSupplements'] || ''}
            onChange={(e) => onFieldChange('husband_nutritionalSupplements', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
            <option value="Yes(vit D3/iron/multi vits)">{opt("Yes(vit D3/iron/multi vits)")}</option>
          </select>
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Are these supplements prescribed by doctor?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_supplementsPrescribed'] || ''}
            onChange={(e) => onFieldChange('husband_supplementsPrescribed', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
      </div>
    </div>
  )
}
