
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type FunctionalAssessmentProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function FunctionalAssessment({ values, onFieldChange, expandedSections, toggleSection }: FunctionalAssessmentProps) {
  const handleChange = (key: string, raw: string) => {
    onFieldChange(key, raw)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('functionalAssessment')}
        aria-expanded={expandedSections.functionalAssessment}
      >
        <span><Bi>5. Functional Assessment</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.functionalAssessment ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.functionalAssessment ? styles.expanded : ''}`}>
        {/* A. Basic Activities of Daily Living (ADL) */}
        <div className={styles.questionSeparator}><Bi>A. Basic Activities of Daily Living (ADL)</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Can you do these without help?</Bi></label>
          </div>
          {/* ADL Bathing */}
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Bathing</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlBathing"
                   value="Yes"
                   checked={values['adlBathing'] === 'Yes'}
                   onChange={(e) => handleChange('adlBathing', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlBathing"
                   value="No"
                   checked={values['adlBathing'] === 'No'}
                   onChange={(e) => handleChange('adlBathing', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* ADL Dressing */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Dressing</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlDressing"
                   value="Yes"
                   checked={values['adlDressing'] === 'Yes'}
                   onChange={(e) => handleChange('adlDressing', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlDressing"
                   value="No"
                   checked={values['adlDressing'] === 'No'}
                   onChange={(e) => handleChange('adlDressing', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* ADL Toileting */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Toileting</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlToileting"
                   value="Yes"
                   checked={values['adlToileting'] === 'Yes'}
                   onChange={(e) => handleChange('adlToileting', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlToileting"
                   value="No"
                   checked={values['adlToileting'] === 'No'}
                   onChange={(e) => handleChange('adlToileting', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* ADL Eating */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Eating</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlEating"
                   value="Yes"
                   checked={values['adlEating'] === 'Yes'}
                   onChange={(e) => handleChange('adlEating', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlEating"
                   value="No"
                   checked={values['adlEating'] === 'No'}
                   onChange={(e) => handleChange('adlEating', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* ADL Moving from bed to chair */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Moving from bed to chair</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlMoving"
                   value="Yes"
                   checked={values['adlMoving'] === 'Yes'}
                   onChange={(e) => handleChange('adlMoving', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="adlMoving"
                   value="No"
                   checked={values['adlMoving'] === 'No'}
                   onChange={(e) => handleChange('adlMoving', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
        </div>
        
        {/* B. Instrumental Activities of Daily Living (IADL) */}
        <div className={styles.questionSeparator}><Bi>B. Instrumental Activities of Daily Living (IADL)</Bi></div>
        <div className={styles.fieldGrid}>
          {/* IADL Cooking */}
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Cooking</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlCooking"
                   value="Yes"
                   checked={values['iadlCooking'] === 'Yes'}
                   onChange={(e) => handleChange('iadlCooking', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlCooking"
                   value="No"
                   checked={values['iadlCooking'] === 'No'}
                   onChange={(e) => handleChange('iadlCooking', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* IADL Shopping */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Shopping</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlShopping"
                   value="Yes"
                   checked={values['iadlShopping'] === 'Yes'}
                   onChange={(e) => handleChange('iadlShopping', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlShopping"
                   value="No"
                   checked={values['iadlShopping'] === 'No'}
                   onChange={(e) => handleChange('iadlShopping', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* IADL Handling money */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Handling money</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlHandlingMoney"
                   value="Yes"
                   checked={values['iadlHandlingMoney'] === 'Yes'}
                   onChange={(e) => handleChange('iadlHandlingMoney', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlHandlingMoney"
                   value="No"
                   checked={values['iadlHandlingMoney'] === 'No'}
                   onChange={(e) => handleChange('iadlHandlingMoney', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* IADL Using telephone */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Using telephone</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlUsingTelephone"
                   value="Yes"
                   checked={values['iadlUsingTelephone'] === 'Yes'}
                   onChange={(e) => handleChange('iadlUsingTelephone', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlUsingTelephone"
                   value="No"
                   checked={values['iadlUsingTelephone'] === 'No'}
                   onChange={(e) => handleChange('iadlUsingTelephone', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>No</Bi></span>
               </label>
             </div>
           </div>
           
           {/* IADL Taking medications */}
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>Taking medications</Bi></label>
             <div className={styles.radioGroup}>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlTakingMedications"
                   value="Yes"
                   checked={values['iadlTakingMedications'] === 'Yes'}
                   onChange={(e) => handleChange('iadlTakingMedications', e.target.value)}
                   className={styles.radio}
                 />
                 <span><Bi>Yes</Bi></span>
               </label>
               <label className={styles.radioLabel}>
                 <input
                   type="radio"
                   name="iadlTakingMedications"
                   value="No"
                   checked={values['iadlTakingMedications'] === 'No'}
                   onChange={(e) => handleChange('iadlTakingMedications', e.target.value)}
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
