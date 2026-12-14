
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'

type ChronicDiseasesProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function ChronicDiseases({ values, onFieldChange, expandedSections, toggleSection }: ChronicDiseasesProps) {
  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('chronicDiseases')}
        aria-expanded={expandedSections.chronicDiseases}
      >
        <span><Bi>6. Chronic Diseases (Select all that apply)</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.chronicDiseases ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.chronicDiseases ? styles.expanded : ''}`}>
        <div className={styles.fieldItem}>
          <div className={styles.checkboxGroupGrid}>
            {[
              { value: 'diabetes', label: 'Diabetes Mellitus (DM)' },
              { value: 'hypertension', label: 'Hypertension' },
              { value: 'thyroidDisease', label: 'Thyroid Disease' },
              { value: 'rheumatoidArthritis', label: 'Rheumatoid Arthritis' },
              { value: 'lupus', label: 'Systemic Lupus Erythematosus' }
            ].map((disease) => {
              const selectedDiseases = values['chronicDiseases'] ? values['chronicDiseases'].split(',') : []
              const isChecked = selectedDiseases.includes(disease.value)
              
              return (
                <label key={disease.value} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={isChecked}
                    onChange={(e) => {
                      const currentValues = values['chronicDiseases'] ? values['chronicDiseases'].split(',') : []
                      if (e.target.checked) {
                        const newValues = [...currentValues, disease.value]
                        onFieldChange('chronicDiseases', newValues.join(','))
                      } else {
                        const newValues = currentValues.filter(v => v !== disease.value)
                        onFieldChange('chronicDiseases', newValues.join(','))
                      }
                    }}
                  />
                  <span><Bi>{disease.label}</Bi></span>
                </label>
              )
            })}
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={(values['chronicDiseases'] || '').split(',').includes('Others')}
                onChange={(e) => {
                  const currentValues = values['chronicDiseases'] ? values['chronicDiseases'].split(',') : []
                  if (e.target.checked) {
                    const newValues = [...currentValues, 'Others']
                    onFieldChange('chronicDiseases', newValues.join(','))
                  } else {
                    const newValues = currentValues.filter(v => v !== 'Others')
                    onFieldChange('chronicDiseases', newValues.join(','))
                    // Clear the other text when unchecking Others
                    onFieldChange('otherChronicDiseases', '')
                  }
                }}
              />
              <span><Bi>Others</Bi></span>
            </label>
          </div>
          {(values['chronicDiseases'] || '').split(',').includes('Others') && (
            <div className={styles.othersInputContainer}>
              <input
                className={styles.fieldInput}
                type="text"
                value={values['otherChronicDiseases'] || ''}
                onChange={(e) => onFieldChange('otherChronicDiseases', e.target.value)}
                placeholder="Specify other chronic diseases..."
                lang="auto"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
