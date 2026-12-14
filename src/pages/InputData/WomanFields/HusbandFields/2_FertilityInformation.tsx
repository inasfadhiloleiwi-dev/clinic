import styles from './HusbandFields.module.css'
import { useState } from 'react'
import { Bi } from '../../../../i18n/bi'
import { opt } from '../../../../i18n/translate'

type FertilityInformationProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function FertilityInformation({ values, onFieldChange }: FertilityInformationProps) {
  const [showWifeOtherInput, setShowWifeOtherInput] = useState(values['wifeOtherEnabled'] === 'true')
  const [showHusbandOtherInput, setShowHusbandOtherInput] = useState(values['husband_husbandOtherEnabled'] === 'true')

  const handleChange = (key: string, raw: string, kind: string = 'digits') => {
    let val = raw
    if (kind === 'digits') {
      val = raw.replace(/\D/g, '')
    } else if (kind === 'letters') {
      val = raw.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '')
    } else if (kind === 'alnum') {
      val = raw.replace(/[^a-zA-Z0-9\u0600-\u06FF\s-]/g, '')
    } else if (kind === 'money') {
      val = raw.replace(/[^0-9.]/g, '')
    } else if (kind === 'date') {
      val = raw.replace(/[^0-9-/]/g, '')
    } else if (kind === 'text') {
      val = raw
    } else if (kind === 'checkbox') {
      val = raw === 'true' ? 'false' : 'true'
    }
    onFieldChange(key, val)
  }

  const handleOtherCheckboxChange = (type: 'wife' | 'husband', checked: boolean) => {
    if (type === 'wife') {
      setShowWifeOtherInput(checked)
      onFieldChange('wifeOtherEnabled', checked ? 'true' : 'false')
      if (!checked) {
        onFieldChange('wifeOtherInfertility', '')
      }
    } else {
      setShowHusbandOtherInput(checked)
      onFieldChange('husband_husbandOtherEnabled', checked ? 'true' : 'false')
      if (!checked) {
        onFieldChange('husband_husbandOtherInfertility', '')
      }
    }
  }

  return (
    <div className={styles.fieldSection}>
      
      {/* Causes of Infertility */}
      <div className={styles.questionSeparator}><Bi>Causes of Infertility:</Bi></div>
      
      {/* Wife Infertility Causes - Horizontal Grid */}
      <div className={styles.horizontalGrid}>
        <div className={styles.categoryLabel}><Bi>Wife:</Bi></div>
        <div className={styles.checkboxItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['wifePCOS'] === 'true'}
              onChange={(e) => onFieldChange('wifePCOS', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>PCOS (Polycystic Ovary Syndrome)</Bi></span>
          </label>
        </div>
        <div className={styles.checkboxItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['wifeTOB'] === 'true'}
              onChange={(e) => onFieldChange('wifeTOB', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Tubal Obstruction (TOB)</Bi></span>
          </label>
        </div>
        <div className={styles.checkboxItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={showWifeOtherInput}
              onChange={(e) => handleOtherCheckboxChange('wife', e.target.checked)}
            />
            <span><Bi>Other</Bi></span>
          </label>
        </div>
      </div>
      
      {/* Wife Other Input - Conditional */}
      {showWifeOtherInput && (
        <div className={styles.othersInputContainer}>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['wifeOtherInfertility'] || ''}
            onChange={(e) => handleChange('wifeOtherInfertility', e.target.value, 'text')}
            placeholder="Enter other wife infertility causes..."
            lang="auto"
          />
        </div>
      )}

      {/* Husband Infertility Causes - Horizontal Grid */}
      <div className={styles.horizontalGrid}>
        <div className={styles.categoryLabel}><Bi>Husband:</Bi></div>
        <div className={styles.checkboxItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={values['husband_husbandProstatitis'] === 'true'}
              onChange={(e) => onFieldChange('husband_husbandProstatitis', e.target.checked ? 'true' : 'false')}
            />
            <span><Bi>Prostatitis</Bi></span>
          </label>
        </div>
        <div className={styles.checkboxItem}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={showHusbandOtherInput}
              onChange={(e) => handleOtherCheckboxChange('husband', e.target.checked)}
            />
            <span><Bi>Other</Bi></span>
          </label>
        </div>
      </div>
      
      {/* Husband Other Input - Conditional */}
      {showHusbandOtherInput && (
        <div className={styles.othersInputContainer}>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_husbandOtherInfertility'] || ''}
            onChange={(e) => handleChange('husband_husbandOtherInfertility', e.target.value, 'text')}
            placeholder="Enter other husband infertility causes..."
            lang="auto"
          />
        </div>
      )}

      {/* First or Secondary Infertility */}
      <div className={styles.questionSeparator}><Bi>First or Secondary Infertility:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Primary Infertility:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_primaryInfertility'] || ''}
            onChange={(e) => handleChange('husband_primaryInfertility', e.target.value)}
            placeholder="Enter years..."
            lang="auto"
          />
        </div>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Secondary Infertility:</Bi></label>
          <input
            className={styles.fieldInput}
            type="text"
            value={values['husband_secondaryInfertility'] || ''}
            onChange={(e) => handleChange('husband_secondaryInfertility', e.target.value)}
            placeholder="Enter years..."
            lang="auto"
          />
        </div>
      </div>

      {/* Unprescribed Drug Use */}
      <div className={styles.questionSeparator}><Bi>Unprescribed Drug Use:</Bi></div>
      <div className={styles.fieldGrid}>
        <div className={styles.fieldItem}>
          <label className={styles.fieldLabel}><Bi>Do you continuously buy drugs without a healthcare prescription (e.g., hormones)?</Bi></label>
          <select
            className={styles.select}
            value={values['husband_unprescribedDrugs'] || ''}
            onChange={(e) => onFieldChange('husband_unprescribedDrugs', e.target.value)}
          >
            <option value="">{opt("Select option")}</option>
            <option value="Yes">{opt("Yes")}</option>
            <option value="No">{opt("No")}</option>
          </select>
        </div>
      </div>
    </div>
  )
}
