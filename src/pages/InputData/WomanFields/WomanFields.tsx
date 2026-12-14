import { useState, useEffect } from 'react'
import styles from './WomanFields.module.css'
import HusbandFields from './HusbandFields/HusbandFields'

// Import all section components
import BasicInformation from './1_BasicInformation'
import PhysicalMeasurements from './2_PhysicalMeasurements'
import MaritalStatus from './3_MaritalStatus'
import ReproductiveHistory from './4_ReproductiveHistory'
import InfertilityDetails from './5_InfertilityDetails'
import ChronicDiseases from './6_ChronicDiseases'
import ChronicDrugUse from './7_ChronicDrugUse'
import GeneralLifestyleHabits from './8_GeneralLifestyleHabits'
import DietaryHabits from './9_DietaryHabits'
import SexualReproductiveHealth from './10_SexualReproductiveHealth'
import PersonalHygieneGrooming from './11_PersonalHygieneGrooming'
import ClinicalHistorySymptoms from './12_ClinicalHistorySymptoms'
import ClinicalExaminationInvestigations from './13_ClinicalExaminationInvestigations'
import WifeMedicalTestsClinicalHistory from './14_WifeMedicalTestsClinicalHistory'
import LaboratoryTests from './15_LaboratoryTests'
import DiagnosesNotes from './16_DiagnosesNotes'
import PatientTreatments from './17_PatientTreatments'
import { canSeeSection, isDoctor } from '../../../lib/roles'
import { Bi } from '../../../i18n/bi'

type Treatment = {
  id: number
  dragName: string
  weight: string
  dose: string
  period: string
  notes: string
}

type WomanFieldsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  onCloseAll?: () => void
  treatments?: Treatment[]
  onTreatmentsChange?: (treatments: Treatment[]) => void
}

export default function WomanFields({ values, onFieldChange, onCloseAll, treatments: externalTreatments, onTreatmentsChange }: WomanFieldsProps) {
  // State for managing which sections are expanded
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    basicInfo: false,
    physicalMeasurements: false,
    maritalStatus: false,
    reproductiveHistory: false,
    infertilityDetails: false,
    chronicDiseases: false,
    chronicDrugUse: false,
    lifestyleHabits: false,
    dietaryHabits: false,
    sexualReproductiveHealth: false,
    personalHygiene: false,
    clinicalHistory: false,
    medicalTests: false,
    wifeMedicalTests: false,
    laboratoryTests: false,
    diagnosesAndNotes: false,
    newGreenSection: false
  })

  const toggleSection = (sectionKey: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }))
  }

  // Effect to close all sections when onCloseAll is called
  useEffect(() => {
    if (onCloseAll) {
      const closeAllSections = () => {
        setExpandedSections({
          basicInfo: false,
          physicalMeasurements: false,
          maritalStatus: false,
          reproductiveHistory: false,
          infertilityDetails: false,
          chronicDiseases: false,
          chronicDrugUse: false,
          lifestyleHabits: false,
          dietaryHabits: false,
          sexualReproductiveHealth: false,
          personalHygiene: false,
          clinicalHistory: false,
          medicalTests: false,
          wifeMedicalTests: false,
          laboratoryTests: false,
          diagnosesAndNotes: false,
          newGreenSection: false
        })
      }
      
      // Add event listener for close all
      const handleCloseAll = () => closeAllSections()
      document.addEventListener('closeAllSections', handleCloseAll)
      
      return () => {
        document.removeEventListener('closeAllSections', handleCloseAll)
      }
    }
  }, [onCloseAll])

  return (
    <div className={styles.womanFields}>
      <h3 className={styles.sectionTitle}><Bi>👩 Woman Information</Bi></h3>
      
      {/* Render all section components */}
      {canSeeSection('Woman', 'BasicInformation') && (<BasicInformation 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'PhysicalMeasurements') && (<PhysicalMeasurements 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'MaritalStatus') && (<MaritalStatus 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'ReproductiveHistory') && (<ReproductiveHistory 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'InfertilityDetails') && (<InfertilityDetails 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'ChronicDiseases') && (<ChronicDiseases 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'ChronicDrugUse') && (<ChronicDrugUse 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'GeneralLifestyleHabits') && (<GeneralLifestyleHabits 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'DietaryHabits') && (<DietaryHabits 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'SexualReproductiveHealth') && (<SexualReproductiveHealth 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'PersonalHygieneGrooming') && (<PersonalHygieneGrooming 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'ClinicalHistorySymptoms') && (<ClinicalHistorySymptoms 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'ClinicalExaminationInvestigations') && (<ClinicalExaminationInvestigations 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'WifeMedicalTestsClinicalHistory') && (<WifeMedicalTestsClinicalHistory 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'LaboratoryTests') && (<LaboratoryTests 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {canSeeSection('Woman', 'DiagnosesNotes') && (<DiagnosesNotes 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection} 
      />)}
      
      {/* Marital Status Question Section */}
      {isDoctor() && (<div className={styles.fieldSection}>
        <div className={styles.sectionTitle} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 1.5rem', fontSize: '1.25rem' }}>
          <span><Bi>Is the woman married?</Bi></span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              style={{
                backgroundColor: values['isMarried'] === 'Yes' ? '#ffffff' : 'transparent',
                color: values['isMarried'] === 'Yes' ? '#000000' : '#ffffff',
                border: '2px solid #ffffff',
                borderRadius: '4px',
                padding: '0.25rem 0.75rem',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold',
                transition: 'all 0.2s ease'
              }}
              onClick={() => onFieldChange('isMarried', 'Yes')}
            >
              <Bi>Yes</Bi>
            </button>
            <button
              type="button"
              style={{
                backgroundColor: values['isMarried'] === 'No' ? '#ffffff' : 'transparent',
                color: values['isMarried'] === 'No' ? '#000000' : '#ffffff',
                border: '2px solid #ffffff',
                borderRadius: '4px',
                padding: '0.25rem 0.75rem',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold',
                transition: 'all 0.2s ease'
              }}
              onClick={() => onFieldChange('isMarried', 'No')}
            >
              <Bi>No</Bi>
            </button>
          </div>
        </div>
      </div>)}

      {/* Husband Fields - Show only when woman is married */}
      {isDoctor() && values['isMarried'] === 'Yes' && (
        <HusbandFields values={values} onFieldChange={onFieldChange} />
      )}

      {canSeeSection('Woman', 'PatientTreatments') && (<PatientTreatments 
        values={values} 
        onFieldChange={onFieldChange} 
        expandedSections={expandedSections} 
        toggleSection={toggleSection}
        treatments={externalTreatments}
        onTreatmentsChange={onTreatmentsChange}
      />)}
    </div>
  )
}