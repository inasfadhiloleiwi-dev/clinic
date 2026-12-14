import { useState, useEffect } from 'react'
import styles from './HusbandFields.module.css'
import HusbandDetails from './1_HusbandDetails'
import FertilityInformation from './2_FertilityInformation'
import LifestyleHabits from './3_LifestyleHabits'
import DietaryHabits from './4_DietaryHabits'
import SexualHealth from './5_SexualHealth'
import PersonalHygiene from './6_PersonalHygiene'
import MedicalTests from './7_MedicalTests'
import ClinicAchievements from './8_ClinicAchievements'
import { Bi } from '../../../../i18n/bi'

type HusbandFieldsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
}

export default function HusbandFields({ values, onFieldChange }: HusbandFieldsProps) {
  // State for managing which sections are expanded
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    husbandDetails: false,
    fertilityInfo: false,
    lifestyleHabits: false,
    dietaryHabits: false,
    sexualHealth: false,
    personalHygiene: false,
    medicalTests: false,
    clinicAchievements: false
  })

  const toggleSection = (sectionKey: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }))
  }

  // Effect to close all sections when closeAllSections event is dispatched
  useEffect(() => {
    const closeAllSections = () => {
      setExpandedSections({
        husbandDetails: false,
        fertilityInfo: false,
        lifestyleHabits: false,
        dietaryHabits: false,
        sexualHealth: false,
        personalHygiene: false,
        medicalTests: false,
        clinicAchievements: false
      })
    }
    
    // Add event listener for close all
    const handleCloseAll = () => closeAllSections()
    document.addEventListener('closeAllSections', handleCloseAll)
    
    return () => {
      document.removeEventListener('closeAllSections', handleCloseAll)
    }
  }, [])

  return (
    <div className={styles.husbandFields}>
      <h3 className={styles.sectionTitle}><Bi>👨 Husband Information</Bi></h3>
      
      {/* Husband's Details Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('husbandDetails')}
          aria-expanded={expandedSections.husbandDetails}
        >
          <span><Bi>1. Husband's Details</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.husbandDetails ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.husbandDetails ? styles.expanded : ''}`}>
          <HusbandDetails values={values} onFieldChange={onFieldChange} />
        </div>
      </div>

      {/* Fertility-Related Information Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('fertilityInfo')}
          aria-expanded={expandedSections.fertilityInfo}
        >
          <span><Bi>2. Fertility-Related Information</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.fertilityInfo ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.fertilityInfo ? styles.expanded : ''}`}>
          <FertilityInformation values={values} onFieldChange={onFieldChange} />
        </div>
      </div>

      {/* General Lifestyle Habits Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('lifestyleHabits')}
          aria-expanded={expandedSections.lifestyleHabits}
        >
          <span><Bi>3. General Lifestyle Habits</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.lifestyleHabits ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.lifestyleHabits ? styles.expanded : ''}`}>
          <LifestyleHabits values={values} onFieldChange={onFieldChange} />
        </div>
      </div>

      {/* Dietary Habits Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('dietaryHabits')}
          aria-expanded={expandedSections.dietaryHabits}
        >
          <span><Bi>4. Dietary Habits</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.dietaryHabits ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.dietaryHabits ? styles.expanded : ''}`}>
          <DietaryHabits values={values} onFieldChange={onFieldChange} />
        </div>
      </div>

      {/* Sexual and Reproductive Health Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('sexualHealth')}
          aria-expanded={expandedSections.sexualHealth}
        >
          <span><Bi>5. Sexual and Reproductive Health</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.sexualHealth ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.sexualHealth ? styles.expanded : ''}`}>
          <SexualHealth values={values} onFieldChange={onFieldChange} />
        </div>
      </div>

      {/* Personal Hygiene and Grooming Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('personalHygiene')}
          aria-expanded={expandedSections.personalHygiene}
        >
          <span><Bi>6. Personal Hygiene and Grooming</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.personalHygiene ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.personalHygiene ? styles.expanded : ''}`}>
          <PersonalHygiene values={values} onFieldChange={onFieldChange} />
        </div>
      </div>

      {/* Husband's Medical Tests and Clinical History Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('medicalTests')}
          aria-expanded={expandedSections.medicalTests}
        >
          <span><Bi>7. Husband's Medical Tests and Clinical History</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.medicalTests ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.medicalTests ? styles.expanded : ''}`}>
          <MedicalTests values={values} onFieldChange={onFieldChange} />
        </div>
      </div>

      {/* Clinic Achievements Section */}
      <div className={styles.fieldSection}>
        <button 
          className={styles.collapsibleHeader}
          onClick={() => toggleSection('clinicAchievements')}
          aria-expanded={expandedSections.clinicAchievements}
        >
          <span><Bi>8. Clinic Achievements (Infertility Cases Treated Successfully)</Bi></span>
          <span className={`${styles.arrow} ${expandedSections.clinicAchievements ? styles.arrowDown : styles.arrowRight}`}>
            ▼
          </span>
        </button>
        
        <div className={`${styles.collapsibleContent} ${expandedSections.clinicAchievements ? styles.expanded : ''}`}>
          <ClinicAchievements values={values} onFieldChange={onFieldChange} />
        </div>
      </div>
    </div>
  )
}
