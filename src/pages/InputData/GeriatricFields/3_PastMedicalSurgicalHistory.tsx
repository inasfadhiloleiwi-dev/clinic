
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type PastMedicalSurgicalHistoryProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function PastMedicalSurgicalHistory({ values, onFieldChange, expandedSections, toggleSection }: PastMedicalSurgicalHistoryProps) {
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
        onClick={() => toggleSection('medicalHistory')}
        aria-expanded={expandedSections.medicalHistory}
      >
        <span><Bi>{"3. Past Medical & Surgical History"}</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.medicalHistory ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.medicalHistory ? styles.expanded : ''}`}>
        {/* Medical Conditions */}
        <div className={styles.questionSeparator}><Bi>Tick all applicable conditions:</Bi></div>
        <div className={styles.fieldGrid}>
          {/* Hypertension */}
          <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['hypertension'] === 'true'}
                 onChange={(e) => handleChange('hypertension', e.target.checked.toString())}
               />
               <span><Bi>Hypertension</Bi></span>
             </label>
           </div>
           
           {/* Diabetes Mellitus */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['diabetesMellitus'] === 'true'}
                 onChange={(e) => handleChange('diabetesMellitus', e.target.checked.toString())}
               />
               <span><Bi>Diabetes Mellitus</Bi></span>
             </label>
           </div>
           
           {/* Heart Disease */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['heartDisease'] === 'true'}
                 onChange={(e) => handleChange('heartDisease', e.target.checked.toString())}
               />
               <span><Bi>Heart disease (e.g., CAD, arrhythmia, HF)</Bi></span>
             </label>
           </div>
           
           {/* Stroke / TIA */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['strokeTIA'] === 'true'}
                 onChange={(e) => handleChange('strokeTIA', e.target.checked.toString())}
               />
               <span><Bi>Stroke / TIA</Bi></span>
             </label>
           </div>
           
           {/* Chronic Kidney Disease */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['chronicKidneyDisease'] === 'true'}
                 onChange={(e) => handleChange('chronicKidneyDisease', e.target.checked.toString())}
               />
               <span><Bi>Chronic kidney disease</Bi></span>
             </label>
           </div>
           
           {/* Chronic Lung Disease */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['chronicLungDisease'] === 'true'}
                 onChange={(e) => handleChange('chronicLungDisease', e.target.checked.toString())}
               />
               <span><Bi>Chronic lung disease (COPD, asthma)</Bi></span>
             </label>
           </div>
           
           {/* Osteoarthritis / Rheumatoid Arthritis */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['osteoarthritisRheumatoid'] === 'true'}
                 onChange={(e) => handleChange('osteoarthritisRheumatoid', e.target.checked.toString())}
               />
               <span><Bi>Osteoarthritis / Rheumatoid arthritis</Bi></span>
             </label>
           </div>
           
           {/* Parkinson/ Memory problems/Alzheimer */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['parkinsonsMemoryAlzheimer'] === 'true'}
                 onChange={(e) => handleChange('parkinsonsMemoryAlzheimer', e.target.checked.toString())}
               />
               <span><Bi>Parkinson/ Memory problems/Alzheimer</Bi></span>
             </label>
           </div>
           
           {/* Cancer */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['cancer'] === 'true'}
                 onChange={(e) => handleChange('cancer', e.target.checked.toString())}
               />
               <span><Bi>Cancer</Bi></span>
             </label>
           </div>
           
           {/* Vision Problems */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['visionProblems'] === 'true'}
                 onChange={(e) => handleChange('visionProblems', e.target.checked.toString())}
               />
               <span><Bi>Vision problems</Bi></span>
             </label>
           </div>
           
           {/* Hearing Problems */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['hearingProblems'] === 'true'}
                 onChange={(e) => handleChange('hearingProblems', e.target.checked.toString())}
               />
               <span><Bi>Hearing problems</Bi></span>
             </label>
           </div>
           
           {/* Depression / Anxiety */}
           <div className={styles.fieldItem}>
             <label className={styles.checkboxLabel}>
               <input
                 type="checkbox"
                 className={styles.checkbox}
                 checked={values['depressionAnxiety'] === 'true'}
                 onChange={(e) => handleChange('depressionAnxiety', e.target.checked.toString())}
               />
               <span><Bi>Depression / Anxiety</Bi></span>
             </label>
           </div>
           
           {/* Others */}
            <div className={styles.fieldItem}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['otherMedicalConditions'] === 'true'}
                  onChange={(e) => handleChange('otherMedicalConditions', e.target.checked.toString())}
                />
                <span><Bi>Others:</Bi></span>
              </label>
              {values['otherMedicalConditions'] === 'true' && (
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['otherMedicalConditionsText'] || ''}
                  onChange={(e) => handleChange('otherMedicalConditionsText', e.target.value)}
                  placeholder="Specify other conditions..."
                  lang="auto"
                />
              )}
            </div>
        </div>
        
        {/* Previous Surgeries */}
        <div className={styles.questionSeparator}><Bi>Previous surgeries:</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Previous surgeries</Bi></label>
             <textarea
               className={styles.textarea}
               value={values['previousSurgeries'] || ''}
               onChange={(e) => handleChange('previousSurgeries', e.target.value)}
               placeholder="List all previous surgeries..."
               rows={4}
               lang="auto"
             />
           </div>
         </div>
      </div>
    </div>
  )
}
