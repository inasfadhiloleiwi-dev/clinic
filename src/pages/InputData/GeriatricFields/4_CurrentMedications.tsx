
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type CurrentMedicationsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function CurrentMedications({ values, onFieldChange, expandedSections, toggleSection }: CurrentMedicationsProps) {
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
        onClick={() => toggleSection('currentMedications')}
        aria-expanded={expandedSections.currentMedications}
      >
        <span><Bi>4. Current Medications</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.currentMedications ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.currentMedications ? styles.expanded : ''}`}>
        {/* List all medications */}
        <div className={styles.questionSeparator}><Bi>List all medications</Bi></div>
        <div className={styles.fieldGrid}>
          {/* List all medications */}
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>List all medications</Bi></label>
             <textarea
               className={styles.textarea}
               value={values['allMedications'] || ''}
               onChange={(e) => handleChange('allMedications', e.target.value)}
               placeholder="List all current medications..."
               rows={4}
               lang="auto"
             />
           </div>
        </div>
        
        {/* Herbal or alternative treatments */}
        <div className={styles.questionSeparator}><Bi>Herbal or Alternative Treatments</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Herbal or alternative treatments</Bi></label>
             <div className={styles.radioGroupGrid}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="herbalAlternativeTreatments"
                   value="Yes"
                   checked={values['herbalAlternativeTreatments'] === 'Yes'}
                   onChange={(e) => handleChange('herbalAlternativeTreatments', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="herbalAlternativeTreatments"
                   value="No"
                   checked={values['herbalAlternativeTreatments'] === 'No'}
                   onChange={(e) => handleChange('herbalAlternativeTreatments', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
        </div>
        
        {/* Who give medication and care */}
        <div className={styles.questionSeparator}><Bi>Medication Care Provider</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Who give medication and care</Bi></label>
             <div className={styles.checkboxGroupGrid}>
               <label className={styles.checkboxLabel}>
                 <input
                   type="checkbox"
                   className={styles.checkbox}
                   checked={values['medicationCareGiver_himself'] === 'true'}
                   onChange={(e) => handleChange('medicationCareGiver_himself', e.target.checked.toString())}
                 />
                 <span><Bi>himself</Bi></span>
               </label>
               <label className={styles.checkboxLabel}>
                 <input
                   type="checkbox"
                   className={styles.checkbox}
                   checked={values['medicationCareGiver_wife'] === 'true'}
                   onChange={(e) => handleChange('medicationCareGiver_wife', e.target.checked.toString())}
                 />
                 <span><Bi>wife</Bi></span>
               </label>
               <label className={styles.checkboxLabel}>
                 <input
                   type="checkbox"
                   className={styles.checkbox}
                   checked={values['medicationCareGiver_daughter'] === 'true'}
                   onChange={(e) => handleChange('medicationCareGiver_daughter', e.target.checked.toString())}
                 />
                 <span><Bi>daughter</Bi></span>
               </label>
               <label className={styles.checkboxLabel}>
                 <input
                   type="checkbox"
                   className={styles.checkbox}
                   checked={values['medicationCareGiver_son'] === 'true'}
                   onChange={(e) => handleChange('medicationCareGiver_son', e.target.checked.toString())}
                 />
                 <span><Bi>son</Bi></span>
               </label>
             </div>
           </div>
        </div>
        
        {/* Medication adherence */}
        <div className={styles.questionSeparator}><Bi>Medication Adherence</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Medication adherence</Bi></label>
             <div className={styles.radioGroupGrid}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="medicationAdherence"
                   value="Always"
                   checked={values['medicationAdherence'] === 'Always'}
                   onChange={(e) => handleChange('medicationAdherence', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Always</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="medicationAdherence"
                   value="Sometimes forget"
                   checked={values['medicationAdherence'] === 'Sometimes forget'}
                   onChange={(e) => handleChange('medicationAdherence', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Sometimes forget</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="medicationAdherence"
                   value="Frequently forget"
                   checked={values['medicationAdherence'] === 'Frequently forget'}
                   onChange={(e) => handleChange('medicationAdherence', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Frequently forget</Bi></span>
               </label>
             </div>
           </div>
        </div>
        
        {/* Source of medications */}
        <div className={styles.questionSeparator}><Bi>Source of Medications</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Source of medications</Bi></label>
             <div className={styles.checkboxGroupGrid}>
               <label className={styles.checkboxLabel}>
                 <input
                   type="checkbox"
                   className={styles.checkbox}
                   checked={values['sourceOfMedications_primary'] === 'true'}
                   onChange={(e) => handleChange('sourceOfMedications_primary', e.target.checked.toString())}
                 />
                 <span><Bi>primary health care centers</Bi></span>
               </label>
               <label className={styles.checkboxLabel}>
                 <input
                   type="checkbox"
                   className={styles.checkbox}
                   checked={values['sourceOfMedications_hospital'] === 'true'}
                   onChange={(e) => handleChange('sourceOfMedications_hospital', e.target.checked.toString())}
                 />
                 <span><Bi>hospital</Bi></span>
               </label>
               <label className={styles.checkboxLabel}>
                 <input
                   type="checkbox"
                   className={styles.checkbox}
                   checked={values['sourceOfMedications_private'] === 'true'}
                   onChange={(e) => handleChange('sourceOfMedications_private', e.target.checked.toString())}
                 />
                 <span><Bi>private</Bi></span>
               </label>
             </div>
           </div>
         </div>
      </div>
    </div>
  )
}
