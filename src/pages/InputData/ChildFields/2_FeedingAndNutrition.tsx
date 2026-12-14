
import styles from './ChildFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type FeedingAndNutritionProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  isExpanded: boolean
  onToggle: () => void
}

const FEEDING_FIELDS = [
  { key: 'typeOfFeedingAsInfant', label: 'Type of Feeding as an Infant', kind: 'select', options: ['Breastfeeding', 'Formula feeding', 'Mixed feeding'] },
  { key: 'currentlyDrinksMilk', label: 'Does the child currently drink milk?', kind: 'select', options: ['Yes', 'No'] },
  { key: 'eatsEggs', label: 'Does the child eat Eggs?', kind: 'select', options: ['Always','Sometimes','May be or little', 'No'] },
  { key: 'eatsFruits', label: 'Does the child eat Fruits?', kind: 'select', options: ['Always','Sometimes','May be or little', 'No'] },
  { key: 'eatsVegetables', label: 'Does the child eat Vegetables?', kind: 'select', options: ['Always','Sometimes','May be or little', 'No'] },
  { key: 'eatsRedMeat', label: 'Does the child eat Meat (Red)?', kind: 'select', options: ['Always','Sometimes','May be or little', 'No'] },
  { key: 'eatsWhiteMeat', label: 'Does the child eat Meat (White)?', kind: 'select', options: ['Always','Sometimes','May be or little', 'No'] },
  { key: 'numberOfMainMealsDaily', label: 'Number of Main Meals Daily', kind: 'digits' },
  { key: 'numberOfSnacksBetweenMealsDaily', label: 'Number of Snacks Between Meals Daily', kind: 'digits' },
  { key: 'financialSupport', label: 'Who supports the child financially?', kind: 'select', options: ['Mother', 'Father', 'Other'] },
  { key: 'otherFinancialSupport', label: 'Other financial support', kind: 'text' },
  { key: 'eatsWhileUsingSmartDevices', label: 'Does the child eat while using smart devices?', kind: 'select', options: ['Always','Sometimes','May be or little', 'No'] },
]

export default function FeedingAndNutrition({ values, onFieldChange, isExpanded, onToggle }: FeedingAndNutritionProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = FEEDING_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'text') {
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
        <span><Bi>2. Feeding and Nutrition</Bi></span>
        <span className={`${styles.arrow} ${isExpanded ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          {/* Type of Feeding as an Infant */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[0].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[0].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[0].key, e.target.value)}
            >
              <option value="">{opt("Select feeding type")}</option>
              {FEEDING_FIELDS[0].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Currently Drinks Milk */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[1].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[1].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[1].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {FEEDING_FIELDS[1].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Eats Eggs */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[2].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[2].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[2].key, e.target.value)}
            >
              <option value="">{opt("Select frequency")}</option>
              {FEEDING_FIELDS[2].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Eats Fruits */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[3].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[3].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[3].key, e.target.value)}
            >
              <option value="">{opt("Select frequency")}</option>
              {FEEDING_FIELDS[3].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Eats Vegetables */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[4].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[4].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[4].key, e.target.value)}
            >
              <option value="">{opt("Select frequency")}</option>
              {FEEDING_FIELDS[4].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Eats Red Meat */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[5].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[5].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[5].key, e.target.value)}
            >
              <option value="">{opt("Select frequency")}</option>
              {FEEDING_FIELDS[5].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Eats White Meat */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[6].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[6].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[6].key, e.target.value)}
            >
              <option value="">{opt("Select frequency")}</option>
              {FEEDING_FIELDS[6].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Number of Main Meals Daily */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[7].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[FEEDING_FIELDS[7].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[7].key, e.target.value)}
              placeholder="Enter number..."
              lang="auto"
            />
          </div>

          {/* Number of Snacks Between Meals Daily */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[8].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[FEEDING_FIELDS[8].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[8].key, e.target.value)}
              placeholder="Enter number..."
              lang="auto"
            />
          </div>

          {/* Financial Support */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[9].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[9].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[9].key, e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              {FEEDING_FIELDS[9].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>

          {/* Other Financial Support */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[10].label}</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values[FEEDING_FIELDS[10].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[10].key, e.target.value)}
              placeholder="Enter other support..."
              lang="auto"
            />
          </div>

          {/* Eats While Using Smart Devices */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>{FEEDING_FIELDS[11].label}</Bi></label>
            <select
              className={styles.select}
              value={values[FEEDING_FIELDS[11].key] || ''}
              onChange={(e) => handleChange(FEEDING_FIELDS[11].key, e.target.value)}
            >
              <option value="">{opt("Select frequency")}</option>
              {FEEDING_FIELDS[11].options?.map(option => (
                <option key={option} value={option}>{opt(option)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
