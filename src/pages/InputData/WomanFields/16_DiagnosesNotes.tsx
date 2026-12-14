
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'

type DiagnosesNotesProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function DiagnosesNotes({ values, onFieldChange, expandedSections, toggleSection }: DiagnosesNotesProps) {
  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('diagnosesAndNotes')}
        aria-expanded={expandedSections.diagnosesAndNotes}
      >
        <span><Bi>16. Diagnoses and Notes</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.diagnosesAndNotes ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.diagnosesAndNotes ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem} style={{ gridColumn: '1 / -1' }}>
            <label className={styles.fieldLabel}><Bi>Medical Diagnoses and Notes</Bi></label>
            <textarea
              className={styles.diagnosesTextarea}
              value={values['diagnosesAndNotes'] || ''}
              onChange={(e) => {
                onFieldChange('diagnosesAndNotes', e.target.value)
                // Auto-resize textarea
                const textarea = e.target
                textarea.style.height = 'auto'
                textarea.style.height = textarea.scrollHeight + 'px'
              }}
              placeholder="📋 Enter diagnoses, medical notes, observations, and any additional information here...

💡 Tips for better organization:
• Use bullet points (•) for multiple diagnoses
• Separate different conditions with line breaks
• Include relevant dates and observations
• Note any medications or treatments prescribed"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
