
import styles from './WomanFields.module.css'
import { Bi } from '../../../i18n/bi'
import { opt } from '../../../i18n/translate'

type SexualReproductiveHealthProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function SexualReproductiveHealth({ values, onFieldChange, expandedSections, toggleSection }: SexualReproductiveHealthProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'sexualIntercourseWeekly' || key === 'yearsBeforeFirstPregnancy' || key === 'yearsBeforeSecondPregnancy') {
      val = raw.replace(/\D/g, '') // digits only for counts
    }
    onFieldChange(key, val)
  }

  // Check if section should be hidden (when Single is selected)
  const shouldHideSection = values.maritalStatus === 'Single'

  if (shouldHideSection) {
    return null
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('sexualReproductiveHealth')}
        aria-expanded={expandedSections.sexualReproductiveHealth}
      >
        <span><Bi>10. Sexual and Reproductive Health</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.sexualReproductiveHealth ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.sexualReproductiveHealth ? styles.expanded : ''}`}>
        {/* Sexual Activity */}
        <div className={styles.questionSeparator}><Bi>Sexual Activity</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Painful sexual intercourse (dyspareunia)</Bi></label>
            <select
              className={styles.select}
              value={values['dyspareunia'] || ''}
              onChange={(e) => onFieldChange('dyspareunia', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="moderate">{opt("moderate")}</option>
              <option value="mild">{opt("mild")}</option>
              <option value="little">{opt("little")}</option>
              <option value="no pain">{opt("no pain")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many times do you have sexual intercourse weekly?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['sexualIntercourseWeekly'] || ''}
              onChange={(e) => handleChange('sexualIntercourseWeekly', e.target.value)}
              placeholder="Enter number of times..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you practice coitus interruptus?</Bi></label>
            <select
              className={styles.select}
              value={values['coitusInterruptus'] || ''}
              onChange={(e) => onFieldChange('coitusInterruptus', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you engage in anal sex?</Bi></label>
            <select
              className={styles.select}
              value={values['analSex'] || ''}
              onChange={(e) => onFieldChange('analSex', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you engage in continuous sex without washing?</Bi></label>
            <select
              className={styles.select}
              value={values['continuousSexWithoutWashing'] || ''}
              onChange={(e) => onFieldChange('continuousSexWithoutWashing', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you have multiple sexual relationships?</Bi></label>
            <select
              className={styles.select}
              value={values['multipleSexualRelationships'] || ''}
              onChange={(e) => onFieldChange('multipleSexualRelationships', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you have unacceptable sexual orientations (e.g., homosexuality)?</Bi></label>
            <select
              className={styles.select}
              value={values['unacceptableSexualOrientations'] || ''}
              onChange={(e) => onFieldChange('unacceptableSexualOrientations', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {/* Pregnancy History */}
        <div className={styles.questionSeparator}><Bi>Pregnancy History</Bi></div>
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Did you get pregnant immediately after marriage?</Bi></label>
            <select
              className={styles.select}
              value={values['pregnantImmediatelyAfterMarriage'] || ''}
              onChange={(e) => onFieldChange('pregnantImmediatelyAfterMarriage', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many years before the first pregnancy?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['yearsBeforeFirstPregnancy'] || ''}
              onChange={(e) => handleChange('yearsBeforeFirstPregnancy', e.target.value)}
              placeholder="Enter number of years..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How many years before the second pregnancy?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['yearsBeforeSecondPregnancy'] || ''}
              onChange={(e) => handleChange('yearsBeforeSecondPregnancy', e.target.value)}
              placeholder="Enter number of years..."
              lang="auto"
            />
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you experience frequent discharge with a foul smell?</Bi></label>
            <select
              className={styles.select}
              value={values['frequentDischargeFoulSmell'] || ''}
              onChange={(e) => onFieldChange('frequentDischargeFoulSmell', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Does the discharge disappear after: Treatment?</Bi></label>
            <select
              className={styles.select}
              value={values['dischargeDisappearAfterTreatment'] || ''}
              onChange={(e) => onFieldChange('dischargeDisappearAfterTreatment', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Does discharge appear after: Sexual intercourse?</Bi></label>
            <select
              className={styles.select}
              value={values['dischargeAppearAfterSexualIntercourse'] || ''}
              onChange={(e) => onFieldChange('dischargeAppearAfterSexualIntercourse', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>

        {/* Contraceptive Methods */}
        <div className={styles.questionSeparator}><Bi>Contraceptive Methods</Bi></div>
        
        {/* Hormonal Contraceptives */}
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you use hormonal contraceptives?</Bi></label>
            <select
              className={styles.select}
              value={values['hormonalContraceptives'] || ''}
              onChange={(e) => onFieldChange('hormonalContraceptives', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>
        
        {/* Hormonal Contraceptive Options */}
        {values['hormonalContraceptives'] === 'Yes' && (
          <div className={styles.fieldItem}>
            <div className={styles.checkboxGroupGrid}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['combinedOralContraceptives'] === 'true'}
                  onChange={(e) => onFieldChange('combinedOralContraceptives', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Combined Oral Contraceptives (COC)</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['progesteroneOnlyPills'] === 'true'}
                  onChange={(e) => onFieldChange('progesteroneOnlyPills', e.target.checked ? 'true' : 'false')}
                />
                <span><Bi>Progesterone-only pills</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['showOtherHormonalInput'] === 'true'}
                  onChange={(e) => {
                    onFieldChange('showOtherHormonalInput', e.target.checked ? 'true' : 'false')
                    if (!e.target.checked) {
                      onFieldChange('otherHormonalContraceptives', '')
                    }
                  }}
                />
                <span><Bi>Other:</Bi></span>
              </label>
            </div>
            {values['showOtherHormonalInput'] === 'true' && (
              <div className={styles.othersInputContainer}>
                <input
                  className={styles.fieldInput}
                  type="text"
                  value={values['otherHormonalContraceptives'] || ''}
                  onChange={(e) => onFieldChange('otherHormonalContraceptives', e.target.value)}
                  placeholder="Enter other hormonal contraceptives..."
                  lang="auto"
                />
              </div>
            )}
          </div>
        )}
        
        {/* Other Contraceptive Methods */}
        <div className={styles.fieldGrid}>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you use an IUD?</Bi></label>
            <select
              className={styles.select}
              value={values['useIUD'] || ''}
              onChange={(e) => onFieldChange('useIUD', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you use condoms?</Bi></label>
            <select
              className={styles.select}
              value={values['useCondoms'] || ''}
              onChange={(e) => onFieldChange('useCondoms', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Tubal ligation:</Bi></label>
            <select
              className={styles.select}
              value={values['tubalLigation'] || ''}
              onChange={(e) => onFieldChange('tubalLigation', e.target.value)}
            >
              <option value="">{opt("Select option")}</option>
              <option value="Yes">{opt("Yes")}</option>
              <option value="No">{opt("No")}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
