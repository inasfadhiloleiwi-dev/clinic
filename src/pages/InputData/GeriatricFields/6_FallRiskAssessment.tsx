
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type FallRiskAssessmentProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function FallRiskAssessment({ values, onFieldChange, expandedSections, toggleSection }: FallRiskAssessmentProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'checkbox') {
      // For checkboxes, toggle between 'true' and 'false'
      val = raw === 'true' ? 'false' : 'true'
    } else {
      // Allow all text characters
      val = raw
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('fallRiskAssessment')}
        aria-expanded={expandedSections.fallRiskAssessment}
      >
        <span><Bi>6. Fall Risk Assessment</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.fallRiskAssessment ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.fallRiskAssessment ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          
          {/* Number of falls */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Number of falls in the last 6 months</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['numberOfFalls'] || ''}
              onChange={(e) => handleChange('numberOfFalls', e.target.value)}
              placeholder="Enter number of falls..."
              lang="auto"
            />
          </div>
          
          {/* Unsteady walking */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you feel unsteady when walking?</Bi></label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="unsteadyWalking"
                  value="Yes"
                  checked={values['unsteadyWalking'] === 'Yes'}
                  onChange={(e) => handleChange('unsteadyWalking', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="unsteadyWalking"
                  value="No"
                  checked={values['unsteadyWalking'] === 'No'}
                  onChange={(e) => handleChange('unsteadyWalking', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Walking aids */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you use walking aids?</Bi></label>
            <div className={styles.checkboxGroup}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['walkingAids_none'] === 'true'}
                  onChange={(e) => handleChange('walkingAids_none', e.target.checked.toString())}
                />
                <span><Bi>None</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['walkingAids_cane'] === 'true'}
                  onChange={(e) => handleChange('walkingAids_cane', e.target.checked.toString())}
                />
                <span><Bi>Cane</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['walkingAids_walker'] === 'true'}
                  onChange={(e) => handleChange('walkingAids_walker', e.target.checked.toString())}
                />
                <span><Bi>Walker</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['walkingAids_wheelchair'] === 'true'}
                  onChange={(e) => handleChange('walkingAids_wheelchair', e.target.checked.toString())}
                />
                <span><Bi>Wheelchair</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Vision problems */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Vision problems?</Bi></label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="visionProblems"
                  value="Yes"
                  checked={values['visionProblems'] === 'Yes'}
                  onChange={(e) => handleChange('visionProblems', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="visionProblems"
                  value="No"
                  checked={values['visionProblems'] === 'No'}
                  onChange={(e) => handleChange('visionProblems', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Hearing problems */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Hearing problems?</Bi></label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="hearingProblems"
                  value="Yes"
                  checked={values['hearingProblems'] === 'Yes'}
                  onChange={(e) => handleChange('hearingProblems', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="hearingProblems"
                  value="No"
                  checked={values['hearingProblems'] === 'No'}
                  onChange={(e) => handleChange('hearingProblems', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
