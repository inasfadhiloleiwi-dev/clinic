import { useState, useEffect } from 'react'
import styles from './ChildFields.module.css'
import GeneralInformation from './1_GeneralInformation'
import FeedingAndNutrition from './2_FeedingAndNutrition'
import SleepAndDailyRoutine from './3_SleepAndDailyRoutine'
import SocialAndBehavioralDevelopment from './4_SocialAndBehavioralDevelopment'
import AcademicInformation from './5_AcademicInformation'
import HealthAndHygiene from './6_HealthAndHygiene'
import PregnancyAndBirthHistory from './7_PregnancyAndBirthHistory'
import SmartDeviceUsage from './8_SmartDeviceUsage'
import MedicalTests from './9_MedicalTests'
import DiagnosesAndNotes from './10_DiagnosesAndNotes'
import PatientTreatments from './11_PatientTreatments'
import { canSeeSection } from '../../../lib/roles'
import { Bi } from '../../../i18n/bi'

type Treatment = {
  id: number
  dragName: string
  weight: string
  dose: string
  period: string
  notes: string
}

type ChildFieldsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  onCloseAll?: () => void
  treatments?: Treatment[]
  onTreatmentsChange?: (treatments: Treatment[]) => void
}

export default function ChildFields({ values, onFieldChange, onCloseAll, treatments: externalTreatments, onTreatmentsChange }: ChildFieldsProps) {
  // State for managing which sections are expanded
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    generalInfo: false,
    feedingAndNutrition: false,
    sleepAndDailyRoutine: false,
    socialAndBehavioral: false,
    academicInfo: false,
    healthAndHygiene: false,
    pregnancyAndBirthHistory: false,
    smartDeviceUsage: false,
    medicalTests: false,
    diagnosesAndNotes: false,
    patientTreatments: false,
  })

  // Internal treatments state
  const [internalTreatments, setInternalTreatments] = useState<Treatment[]>([])
  
  // Use external treatments if provided, otherwise use internal state
  const treatments = externalTreatments || internalTreatments
  const handleTreatmentsChange = (newTreatments: Treatment[]) => {
    if (externalTreatments && onTreatmentsChange) {
      onTreatmentsChange(newTreatments)
    } else {
      setInternalTreatments(newTreatments)
    }
  }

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
          generalInfo: false,
          feedingAndNutrition: false,
          sleepAndDailyRoutine: false,
          socialAndBehavioral: false,
          academicInfo: false,
          healthAndHygiene: false,
          pregnancyAndBirthHistory: false,
          smartDeviceUsage: false,
          medicalTests: false,
          diagnosesAndNotes: false,
          patientTreatments: false,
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
    <div className={styles.childFields}>
      <h3 className={styles.sectionTitle}><Bi>👶 Child Information</Bi></h3>
      
      {/* General Information Section */}
      {canSeeSection('Child', 'GeneralInformation') && (<GeneralInformation
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.generalInfo}
        onToggle={() => toggleSection('generalInfo')}
      />)}

      {/* Feeding and Nutrition Section */}
      {canSeeSection('Child', 'FeedingAndNutrition') && (<FeedingAndNutrition
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.feedingAndNutrition}
        onToggle={() => toggleSection('feedingAndNutrition')}
      />)}

      {/* Sleep and Daily Routine Section */}
      {canSeeSection('Child', 'SleepAndDailyRoutine') && (<SleepAndDailyRoutine
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.sleepAndDailyRoutine}
        onToggle={() => toggleSection('sleepAndDailyRoutine')}
      />)}

      {/* Social and Behavioral Development Section */}
      {canSeeSection('Child', 'SocialAndBehavioralDevelopment') && (<SocialAndBehavioralDevelopment
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.socialAndBehavioral}
        onToggle={() => toggleSection('socialAndBehavioral')}
      />)}

      {/* Academic Information Section */}
      {canSeeSection('Child', 'AcademicInformation') && (<AcademicInformation
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.academicInfo}
        onToggle={() => toggleSection('academicInfo')}
      />)}

      {/* Health and Hygiene Section */}
      {canSeeSection('Child', 'HealthAndHygiene') && (<HealthAndHygiene
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.healthAndHygiene}
        onToggle={() => toggleSection('healthAndHygiene')}
      />)}

      {/* Pregnancy and Birth History Section */}
      {canSeeSection('Child', 'PregnancyAndBirthHistory') && (<PregnancyAndBirthHistory
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.pregnancyAndBirthHistory}
        onToggle={() => toggleSection('pregnancyAndBirthHistory')}
      />)}

      {/* Smart Device Usage Section */}
      {canSeeSection('Child', 'SmartDeviceUsage') && (<SmartDeviceUsage
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.smartDeviceUsage}
        onToggle={() => toggleSection('smartDeviceUsage')}
      />)}

      {/* Medical Tests Section */}
      {canSeeSection('Child', 'MedicalTests') && (<MedicalTests
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.medicalTests}
        onToggle={() => toggleSection('medicalTests')}
      />)}

      {/* Diagnoses and Notes Section */}
      {canSeeSection('Child', 'DiagnosesAndNotes') && (<DiagnosesAndNotes
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.diagnosesAndNotes}
        onToggle={() => toggleSection('diagnosesAndNotes')}
      />)}

      {/* Patient Treatments Section */}
      {canSeeSection('Child', 'PatientTreatments') && (<PatientTreatments
        values={values}
        onFieldChange={onFieldChange}
        isExpanded={expandedSections.patientTreatments}
        onToggle={() => toggleSection('patientTreatments')}
        treatments={treatments}
        onTreatmentsChange={handleTreatmentsChange}
      />)}
    </div>
  )
}
