import { useState, useEffect } from 'react'
import styles from './GeriatricFields.module.css'

// Import all section components
import BasicInformation from './1_BasicInformation'
import PhysicalMeasurements from './2_PhysicalMeasurements'
import PastMedicalSurgicalHistory from './3_PastMedicalSurgicalHistory'
import CurrentMedications from './4_CurrentMedications'
import FunctionalAssessment from './5_FunctionalAssessment'
import FallRiskAssessment from './6_FallRiskAssessment'
import NutritionalAssessment from './7_NutritionalAssessment'
import SocialEnvironmentalFactors from './8_SocialEnvironmentalFactors'
import Investigations from './9_Investigations'
import LeisureHobbies from './10_LeisureHobbies'
import DiagnosesAndNotes from './11_DiagnosesAndNotes'
import PatientTreatments from './12_PatientTreatments'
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

type GeriatricFieldsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  onCloseAll?: () => void
  treatments?: Treatment[]
  onTreatmentsChange?: (treatments: Treatment[]) => void
}

export default function GeriatricFields({ values, onFieldChange, onCloseAll, treatments: externalTreatments, onTreatmentsChange }: GeriatricFieldsProps) {
  // State for managing which sections are expanded
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    basicInfo: false, // Default to collapsed
    physicalMeasurements: false, // Default to collapsed
    medicalHistory: false, // Default to collapsed
    currentMedications: false, // Default to collapsed
    functionalAssessment: false, // Default to collapsed
    fallRiskAssessment: false, // Default to collapsed
    nutritionalAssessment: false, // Default to collapsed
    socialEnvironmentalFactors: false, // Default to collapsed
    investigations: false, // Default to collapsed
    leisureHobbies: false, // Default to collapsed
    diagnosesAndNotes: false, // Default to collapsed
    patientTreatments: false, // Default to collapsed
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
          basicInfo: false,
          physicalMeasurements: false,
          medicalHistory: false,
          currentMedications: false,
          functionalAssessment: false,
          fallRiskAssessment: false,
          nutritionalAssessment: false,
          socialEnvironmentalFactors: false,
          investigations: false,
          leisureHobbies: false,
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
    <div className={styles.geriatricFields}>
      <h3 className={styles.sectionTitle}><Bi>👴👵 Geriatric Information</Bi></h3>
      
      {/* Render all section components */}
      {canSeeSection('Geriatric', 'BasicInformation') && (<BasicInformation 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'PhysicalMeasurements') && (<PhysicalMeasurements 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'PastMedicalSurgicalHistory') && (<PastMedicalSurgicalHistory 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'CurrentMedications') && (<CurrentMedications 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'FunctionalAssessment') && (<FunctionalAssessment 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'FallRiskAssessment') && (<FallRiskAssessment 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'NutritionalAssessment') && (<NutritionalAssessment 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'SocialEnvironmentalFactors') && (<SocialEnvironmentalFactors 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'Investigations') && (<Investigations 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'LeisureHobbies') && (<LeisureHobbies 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'DiagnosesAndNotes') && (<DiagnosesAndNotes 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      />)}
      
      {canSeeSection('Geriatric', 'PatientTreatments') && (<PatientTreatments 
        values={values}
        onFieldChange={onFieldChange}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
        treatments={treatments}
        onTreatmentsChange={handleTreatmentsChange}
      />)}
    </div>
  )
}
