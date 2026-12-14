
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type BasicInformationProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

const GERIATRIC_FIELDS = [
  // 1. Basic Information
  { key: 'idNumber', label: 'ID Number', kind: 'alnum' },
  { key: 'date', label: 'Date', kind: 'date' },
  { key: 'name', label: 'Name', kind: 'letters' },
  { key: 'age', label: 'Age', kind: 'digits' },
  { key: 'gender', label: 'Gender', kind: 'select', options: ['Male', 'Female'] },
  { key: 'maritalStatus', label: 'Marital Status', kind: 'select', options: ['Single', 'Married', 'Widowed', 'Divorced'] },
  { key: 'address', label: 'Address', kind: 'text' },
  { key: 'contactNumber', label: 'Contact Number', kind: 'text' },
  { key: 'educationLevel', label: 'Education Level', kind: 'select', options: ['Illiterate', 'Primary', 'Secondary', 'Higher'] },
  { key: 'occupationBeforeRetirement', label: 'Occupation (before retirement)', kind: 'text' },
  { key: 'livingArrangement', label: 'Living Arrangement', kind: 'select', options: ['Alone', 'With spouse', 'With children/family', 'Nursing home'] },
  { key: 'sourceOfIncome', label: 'Source of income', kind: 'select', options: ['Salary', 'Pension', 'Family support'] },
  { key: 'otherSourceOfIncome', label: 'Other source of income', kind: 'text' },
  { key: 'socioeconomicState', label: 'Socioeconomic state', kind: 'select', options: ['poor', 'middle class', 'high class'] },
  { key: 'numberOfChildren', label: 'How many children does have?', kind: 'digits' },
]

export default function BasicInformation({ values, onFieldChange, expandedSections, toggleSection }: BasicInformationProps) {
  const handleChange = (key: string, raw: string) => {
    const spec = GERIATRIC_FIELDS.find(f => f.key === key)
    const kind = spec?.kind
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'letters') {
      // Allow Arabic + English letters and spaces only
      val = raw.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '')
    } else if (kind === 'alnum') {
      // Allow Arabic + English letters, numbers, spaces and dash
      val = raw.replace(/[^a-zA-Z0-9\u0600-\u06FF\s-]/g, '')
    } else if (kind === 'money') {
      // Allow numbers and decimal point
      val = raw.replace(/[^0-9.]/g, '')
    } else if (kind === 'text') {
      // Allow all text characters
      val = raw
    } else if (kind === 'checkbox') {
      // For checkboxes, toggle between 'true' and 'false'
      val = raw === 'true' ? 'false' : 'true'
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('basicInfo')}
        aria-expanded={expandedSections.basicInfo}
      >
        <span><Bi>1. Basic Information</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.basicInfo ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.basicInfo ? styles.expanded : ''}`}>
        {/* Personal Information */}
        <div className={styles.questionSeparator}><Bi>Personal Information</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[0].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="text"
               value={values[GERIATRIC_FIELDS[0].key] || ''}
               readOnly
               placeholder="Auto-generated ID number"
               lang="auto"
               style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
             />
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[1].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="date"
               value={values[GERIATRIC_FIELDS[1].key] || new Date().toISOString().split('T')[0]}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[1].key, e.target.value)}
               lang="auto"
             />
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[2].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="text"
               value={values[GERIATRIC_FIELDS[2].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[2].key, e.target.value)}
               placeholder={`Enter ${GERIATRIC_FIELDS[2].label.toLowerCase()}...`}
               lang="auto"
             />
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[3].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="number"
               value={values[GERIATRIC_FIELDS[3].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[3].key, e.target.value)}
               placeholder={`Enter ${GERIATRIC_FIELDS[3].label.toLowerCase()}...`}
               lang="auto"
             />
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[4].label}</Bi></label>
             <select
               className={styles.select}
               value={values[GERIATRIC_FIELDS[4].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[4].key, e.target.value)}
             >
               <option value="">Select {GERIATRIC_FIELDS[4].label.toLowerCase()}</option>
               {GERIATRIC_FIELDS[4].options?.map(option => (
                 <option key={option} value={option}>{opt(option)}</option>
               ))}
             </select>
           </div>
        </div>
        
        {/* Contact Information */}
        <div className={styles.questionSeparator}><Bi>Contact Information</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[6].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="text"
               value={values[GERIATRIC_FIELDS[6].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[6].key, e.target.value)}
               placeholder={`Enter ${GERIATRIC_FIELDS[6].label.toLowerCase()}...`}
               lang="auto"
             />
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[7].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="text"
               value={values[GERIATRIC_FIELDS[7].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[7].key, e.target.value)}
               placeholder={`Enter ${GERIATRIC_FIELDS[7].label.toLowerCase()}...`}
               lang="auto"
             />
           </div>
        </div>
        
        {/* Education and Occupation */}
        <div className={styles.questionSeparator}><Bi>Education and Occupation</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[8].label}</Bi></label>
             <select
               className={styles.select}
               value={values[GERIATRIC_FIELDS[8].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[8].key, e.target.value)}
             >
               <option value="">Select {GERIATRIC_FIELDS[8].label.toLowerCase()}</option>
               {GERIATRIC_FIELDS[8].options?.map(option => (
                 <option key={option} value={option}>{opt(option)}</option>
               ))}
             </select>
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[9].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="text"
               value={values[GERIATRIC_FIELDS[9].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[9].key, e.target.value)}
               placeholder={`Enter ${GERIATRIC_FIELDS[9].label.toLowerCase()}...`}
               lang="auto"
             />
           </div>
        </div>
        
        {/* Living Arrangement */}
        <div className={styles.questionSeparator}><Bi>Living Arrangement</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[10].label}</Bi></label>
             <select
               className={styles.select}
               value={values[GERIATRIC_FIELDS[10].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[10].key, e.target.value)}
             >
               <option value="">Select {GERIATRIC_FIELDS[10].label.toLowerCase()}</option>
               {GERIATRIC_FIELDS[10].options?.map(option => (
                 <option key={option} value={option}>{opt(option)}</option>
               ))}
             </select>
           </div>
        </div>
        
        {/* Financial Information */}
        <div className={styles.questionSeparator}><Bi>Financial Information</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[11].label}</Bi></label>
             <select
               className={styles.select}
               value={values[GERIATRIC_FIELDS[11].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[11].key, e.target.value)}
             >
               <option value="">Select {GERIATRIC_FIELDS[11].label.toLowerCase()}</option>
               {GERIATRIC_FIELDS[11].options?.map(option => (
                 <option key={option} value={option}>{opt(option)}</option>
               ))}
             </select>
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[12].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="text"
               value={values[GERIATRIC_FIELDS[12].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[12].key, e.target.value)}
               placeholder={`Enter ${GERIATRIC_FIELDS[12].label.toLowerCase()}...`}
               lang="auto"
             />
           </div>
           
           <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[13].label}</Bi></label>
             <select
               className={styles.select}
               value={values[GERIATRIC_FIELDS[13].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[13].key, e.target.value)}
             >
               <option value="">Select {GERIATRIC_FIELDS[13].label.toLowerCase()}</option>
               {GERIATRIC_FIELDS[13].options?.map(option => (
                 <option key={option} value={option}>{opt(option)}</option>
               ))}
             </select>
           </div>
        </div>
        
        {/* Family Information */}
        <div className={styles.questionSeparator}><Bi>Family Information</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
             <label className={styles.fieldLabel}><Bi>{GERIATRIC_FIELDS[14].label}</Bi></label>
             <input
               className={styles.fieldInput}
               type="number"
               value={values[GERIATRIC_FIELDS[14].key] || ''}
               onChange={(e) => handleChange(GERIATRIC_FIELDS[14].key, e.target.value)}
               placeholder={`Enter ${GERIATRIC_FIELDS[14].label.toLowerCase()}...`}
               lang="auto"
             />
           </div>
         </div>
      </div>
    </div>
  )
}
