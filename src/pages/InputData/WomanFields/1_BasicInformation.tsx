import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type BasicInformationProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function BasicInformation({ values, onFieldChange, expandedSections, toggleSection }: BasicInformationProps) {
  const handleChange = (key: string, raw: string) => {

    let val = raw
    if (key === 'age') {
      val = raw.replace(/\D/g, '') // digits only
    } else if (key === 'name' || key === 'occupational') {
      val = raw.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '') // letters only
    } else if (key === 'familyIncome') {
      val = raw.replace(/[^0-9.]/g, '') // money format
    } else if (key === 'date') {
      val = raw.replace(/[^0-9-/]/g, '') // date format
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
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>ID Number</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['idNumber'] || ''}
              readOnly
              placeholder="Auto-generated ID number"
              lang="auto"
              style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Date</Bi></label>
            <input
              className={styles.fieldInput}
              type="date"
              value={values['date'] || new Date().toISOString().split('T')[0]}
              onChange={(e) => handleChange('date', e.target.value)}
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Address</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['address'] || ''}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="Enter address..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Contact Number</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['contactNumber'] || ''}
              onChange={(e) => handleChange('contactNumber', e.target.value)}
              placeholder="Enter contact number..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Name</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['name'] || ''}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter name..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Age</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['age'] || ''}
              onChange={(e) => handleChange('age', e.target.value)}
              placeholder="Enter age..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Occupational</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['occupational'] || ''}
              onChange={(e) => handleChange('occupational', e.target.value)}
              placeholder="Enter occupation..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Socioeconomic State</Bi></label>
            <select
              className={styles.select}
              value={values['socioeconomicState'] || ''}
              onChange={(e) => handleChange('socioeconomicState', e.target.value)}
            >
              <option value="">{opt("Select socioeconomic state")}</option>
              <option value="own house">{opt("Own house")}</option>
              <option value="rent house">{opt("Rent house")}</option>
              <option value="with family">{opt("With family")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Family Income</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['familyIncome'] || ''}
              onChange={(e) => handleChange('familyIncome', e.target.value)}
              placeholder="Enter family income..."
              lang="auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
