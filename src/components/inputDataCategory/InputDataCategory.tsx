import styles from './InputDataCategory.module.css'
import { Bi } from '../../i18n/bi'

type InputDataCategoryProps = {
  selectedCategory: 'Woman' | 'Child' | 'Geriatric' | null
  onCategoryChange: (category: 'Woman' | 'Child' | 'Geriatric') => void
  disabled?: boolean
}

export default function InputDataCategory({ 
  selectedCategory, 
  onCategoryChange, 
  disabled = false 
}: InputDataCategoryProps) {
  const categories = [
    { id: 'Woman', label: 'Woman', icon: '👩' },
    { id: 'Child', label: 'Child', icon: '👶' },
    { id: 'Geriatric', label: 'Geriatric', icon: '👴👵' }
  ] as const

  return (
    <div className={styles.categoryContainer}>
      <div className={styles.categoryGrid}>
        {categories.map((category) => (
          <div
            key={category.id}
            className={`${styles.categoryItem} ${
              selectedCategory === category.id ? styles.categoryItemSelected : ''
            } ${disabled ? styles.categoryItemDisabled : ''}`}
            onClick={() => !disabled && onCategoryChange(category.id)}
          >
            <input
              type="radio"
              id={category.id}
              name="patientCategory"
              checked={selectedCategory === category.id}
              onChange={() => !disabled && onCategoryChange(category.id)}
              className={styles.radioInput}
              disabled={disabled}
            />
            <label 
              htmlFor={category.id} 
              className={styles.categoryLabel}
            >
              <span className={styles.categoryIcon}>{category.icon}</span>
              <span className={styles.categoryText}><Bi>{category.label}</Bi></span>
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
