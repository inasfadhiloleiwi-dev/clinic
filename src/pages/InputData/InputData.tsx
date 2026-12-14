import { useMemo, useState, useEffect } from 'react'
import styles from './InputData.module.css'
import WomanFields from './WomanFields/WomanFields'
import ChildFields from './ChildFields/ChildFields'
import GeriatricFields from './GeriatricFields/GeriatricFields'
import InputDataActions from '../../components/inputDataActions/InputDataActions'
import InputDataCategory from '../../components/inputDataCategory/InputDataCategory'
import Confirmation from '../../components/ModalConfirmation/ModalConfirmation'
import ModalNotification from '../../components/modalNotification/ModalNotification'
import type { FormState as StoredFormState } from '../../lib/patients'
import { Bi } from '../../i18n/bi'

type FieldKind =
  | 'digits'
  | 'date'
  | 'letters'
  | 'alnum'
  | 'money'
  | 'textarea'
  | 'select'

type Field = { key: string; label: string; kind?: FieldKind; options?: string[] }

type Treatment = {
  id: number
  dragName: string
  weight: string
  dose: string
  period: string
  notes: string
}

const BASIC_FIELDS: Field[] = []

type FormState = Record<string, string>

function parseTreatmentsFromValues(source: FormState): Treatment[] {
  if (!source.treatments) return []
  try {
    const parsed = JSON.parse(source.treatments) as Treatment[]
    if (!Array.isArray(parsed)) return []
    return parsed.map((treatment, index) => ({
      ...treatment,
      id: treatment.id || index + 1,
    }))
  } catch {
    return []
  }
}

function buildFormSnapshot(values: FormState, treatments: Treatment[]): string {
  return JSON.stringify({
    values,
    treatments: JSON.stringify(treatments),
  })
}

type InputDataPageProps = {
  onSave?: (values: StoredFormState, category?: 'Child' | 'Woman' | 'Geriatric') => void
  editingId?: string
  initialValues?: Record<string, string>
  initialCategory?: 'Child' | 'Woman' | 'Geriatric'
  onOverwrite?: (values: StoredFormState, category?: 'Child' | 'Woman' | 'Geriatric') => void
  inModal?: boolean
}

export default function InputDataPage({
  onSave,
  editingId,
  initialValues,
  initialCategory,
  onOverwrite,
  inModal = false,
}: InputDataPageProps) {
  const [isWomanSelected, setIsWomanSelected] = useState(false)
  const [isChildSelected, setIsChildSelected] = useState(false)
  const [isGeriatricSelected, setIsGeriatricSelected] = useState(false)

  // Helper function to get selected category
  const getSelectedCategory = (): 'Woman' | 'Child' | 'Geriatric' | null => {
    if (isWomanSelected) return 'Woman'
    if (isChildSelected) return 'Child'
    if (isGeriatricSelected) return 'Geriatric'
    return null
  }

  // Helper function to handle category change
  const handleCategoryChange = (category: 'Woman' | 'Child' | 'Geriatric') => {
    setIsWomanSelected(category === 'Woman')
    setIsChildSelected(category === 'Child')
    setIsGeriatricSelected(category === 'Geriatric')
  }

  // Helper function to close all sections
  const handleCloseAllSections = () => {
    // Dispatch custom event to close all sections
    document.dispatchEvent(new CustomEvent('closeAllSections'))
  }

  const [baselineSnapshot, setBaselineSnapshot] = useState<string | null>(null)

  // Load initial values when editing
  useEffect(() => {
    if (editingId && initialValues && initialCategory) {
      handleCategoryChange(initialCategory)
      const treatmentsWithIds = parseTreatmentsFromValues(initialValues)
      setValues(initialValues)
      setTreatments(treatmentsWithIds)
      setBaselineSnapshot(buildFormSnapshot(initialValues, treatmentsWithIds))
    } else {
      setBaselineSnapshot(null)
    }
  }, [editingId, initialValues, initialCategory])

  const allFields = useMemo(() => {
    let fields = [...BASIC_FIELDS]
    if (isWomanSelected) {
      // Add woman fields keys
      const womanKeys = [
        'name', 'age', 'occupational', 'socioeconomicState', 'familyIncome',
        'height', 'weight', 'bmi', 'bloodPressure', 'maritalStatus',
        'numberOfPregnancies', 'numberOfBirths', 'numberOfAbortions',
        'numberOfNaturalDeliveries', 'numberOfCSectionDeliveries',
        'numberOfCervicalCerclages', 'typeOfFeeding', 'isMarried',
        // Husband fields - prefixed with husband_
        'husband_idNumber', 'husband_address', 'husband_contactNumber',
        'husband_height', 'husband_weight', 'husband_bmi',
        'husband_occupation', 'husband_otherOccupation',
        'husband_socioeconomicState', 'husband_familyIncome', 'husband_secondWife',
        'husband_diabetes', 'husband_hypertension', 'husband_kidneyDiseases', 'husband_otherChronicDiseases',
        'husband_insulin', 'husband_antihypertensives', 'husband_steroids', 'husband_statins', 'husband_otherMedications',
        'husband_husbandOtherEnabled', 'husband_husbandProstatitis', 'husband_husbandOtherInfertility',
        'husband_primaryInfertility', 'husband_secondaryInfertility', 'husband_unprescribedDrugs',
        'husband_physicalActivity', 'husband_smoking', 'husband_bedtimeRoutine', 'husband_smartphoneUsage', 'husband_showeringHabits',
        'husband_fruitsDaily', 'husband_vegetablesDaily', 'husband_fastFoodDaily', 'husband_fastFoodWeekly',
        'husband_snacksPerDay', 'husband_snacksPerWeek', 'husband_teaDaily', 'husband_coffeeWeekly',
        'husband_redMeatDays', 'husband_whiteMeatDays', 'husband_carbohydrateMeals',
        'husband_nutritionalSupplements', 'husband_supplementsPrescribed',
        'husband_sexualIntercourseWeekly', 'husband_coitusInterruptus', 'husband_analSex',
        'husband_continuousSexWithoutWashing', 'husband_multipleSexualRelationships', 'husband_unacceptableSexualOrientations',
        'husband_underwearChangeWeekly', 'husband_improperCleaningBehaviors',
        // Medical tests fields
        'husband_iuiBefore', 'husband_iuiAttempts', 'husband_ivfBefore', 'husband_testicularBiopsy', 'husband_biopsyTimes',
        'husband_varicosity', 'husband_varicosityOperation', 'husband_varicosityOperationDate',
        'husband_semenAnalysisNormal', 'husband_semenAnalysisAbnormal', 'husband_semenConcentration',
        'husband_semenTotalMotility', 'husband_semenProgressiveMotility', 'husband_semenNonProgressive',
        'husband_semenImmotile', 'husband_semenNormalSperm', 'husband_semenAbnormalSperm',
        'husband_semenAgglutination', 'husband_semenPusCells', 'husband_semenCultureGrowth',
        'husband_semenCultureBacteria', 'husband_semenCultureBacteriaOther',
        'husband_semenCultureAminoglycosides', 'husband_semenCultureFourthGen', 'husband_semenCultureGlycopeptides',
        'husband_semenCultureBetaLactam', 'husband_semenCultureTetracycline', 'husband_semenCultureImidazolidine',
        'husband_semenCultureSulpha', 'husband_semenCultureThirdGen',
        'husband_fsh', 'husband_lh', 'husband_serumTestosterone', 'husband_serumProlactin',
        'husband_dnaFragmentation', 'husband_serumVitaminD3', 'husband_hemoglobinA1c',
        'husband_cbcNormal', 'husband_cbcAbnormal', 'husband_crp', 'husband_serumFerritin',
        'husband_urineCultureGrowth', 'husband_urineCultureBacteria', 'husband_urineCultureBacteriaOther',
        'husband_urineCultureAminoglycosides', 'husband_urineCultureFourthGen', 'husband_urineCultureGlycopeptides',
        'husband_urineCultureBetaLactam', 'husband_urineCultureTetracycline', 'husband_urineCultureImidazolidine',
        'husband_urineCultureSulpha', 'husband_urineCultureThirdGen',
        // Clinic achievements fields
        'husband_infertilityTreatmentStatus', 'husband_primaryInfertilityYears', 'husband_primaryInfertilityPregnancyTime',
        'husband_primaryInfertilityTreatmentMethod', 'husband_primaryInfertilityTreatmentOther',
        'husband_primaryInfertilityOutcome', 'husband_primaryInfertilityLiveBirth', 'husband_primaryInfertilityLiveBirthReason',
        'husband_primaryInfertilityNotes', 'husband_secondaryInfertilityYears', 'husband_secondaryInfertilityPregnancyTime',
        'husband_secondaryInfertilityTreatmentMethod', 'husband_secondaryInfertilityTreatmentOther',
        'husband_secondaryInfertilityOutcome', 'husband_secondaryInfertilityLiveBirth', 'husband_secondaryInfertilityLiveBirthReason',
        'husband_secondaryInfertilityNotes',
        // ChronicDrugUse fields
        'drugNames', 'yearsOfTreatment', 'monthsOfTreatment'
      ]
      fields = [...fields, ...womanKeys.map(key => ({ key, label: key }))]
    }
    if (isChildSelected) {
      // Add child fields keys
      const childKeys = [
        'childAge', 'gender', 'bmi', 'height', 'weight', 'childSequenceInFamily',
        'numberOfSiblings', 'motherOccupation', 'fatherOccupation', 'socioeconomicState',
        'familyIncome', 'isOrphaned', 'livesWithGrandparents',
        'typeOfFeedingAsInfant', 'currentlyDrinksMilk', 'eatsEggs', 'eatsFruits', 'eatsVegetables',
        'eatsRedMeat', 'eatsWhiteMeat', 'numberOfMainMealsDaily', 'numberOfSnacksBetweenMealsDaily',
        'financialSupport', 'otherFinancialSupport', 'eatsWhileUsingSmartDevices',
        'totalSleepHoursDaily', 'daytimeSleepHours', 'nighttimeSleepHours', 'bedtime',
        'bedwets', 'bedwettingFrequencyWeekly',
        'playsWithOtherChildren', 'playHoursDaily', 'playsWithFriendsDuringSports', 'isIsolationist',
        'isHostile', 'parentsTalkToChild', 'rejectsOrders', 'complainsFrequently', 'hatesSchool',
        'hatesStudying', 'abusedByParents', 'academicYear', 'academicLevel', 'attendsDaycare',
        'hygieneResponsible', 'otherHygieneResponsible', 'abdominalPain', 'analItching', 'diarrhea',
        'diarrheaFrequencyDaily', 'constipation', 'constipationFrequencyWeekly', 'birthType',
        'motherDiseasesDuringPregnancy', 'otherMotherDiseases', 'smartDeviceHoursDaily', 'playsGamesOrWatchesMedia',
        'wbc', 'lymphocytes', 'neutrophils', 'rbc', 'hb', 'pcv', 'platelets', 'esr', 'crp',
        'serumVitaminD3', 'serumFerritin', 'hpyloriTest', 'tsh', 'growthHormone', 'ttgAntibody',
        'celiacAntibody', 'tsb', 'hepatitisA', 'hbpathy', 'hereditaryAnemia',
        'eyeExamination',
        'gueSugar', 'gueAlbumin', 'gueAmorphous', 'gueCaOxalate', 'guePusCells', 'gueRbcs',
        'gueCast', 'gueEpithelialCells', 'gueUrobilinogen',
        'cultureAminoglycosides', 'cultureFluoroquinolones', 'cultureGlycopeptides', 'cultureBetaLactam',
        'cultureTetracycline', 'cultureImidazolidine', 'cultureSulphaGroup', 'cultureThirdGeneration',
        'bacterial', 'candidiasis'
      ]
      fields = [...fields, ...childKeys.map(key => ({ key, label: key }))]
    }
    if (isGeriatricSelected) {
      // Add geriatric fields keys
      const geriatricKeys = [
        'name', 'age', 'gender', 'maritalStatus', 'address', 'contactNumber', 'educationLevel',
        'occupationBeforeRetirement', 'livingArrangement', 'sourceOfIncome', 'otherSourceOfIncome',
        'socioeconomicState', 'numberOfChildren',
        'weight', 'height', 'bmi', 'bloodPressureSystolic', 'bloodPressureDiastolic', 'pulse', 'temperature', 'respiratoryRate',
        'hypertension', 'diabetesMellitus', 'heartDisease', 'strokeTIA', 'chronicKidneyDisease', 'chronicLungDisease',
        'osteoarthritisRheumatoid', 'parkinsonsMemoryAlzheimer', 'cancer', 'visionProblems', 'hearingProblems',
        'depressionAnxiety', 'otherMedicalConditions', 'otherMedicalConditionsText', 'previousSurgeries',
        'allMedications', 'herbalAlternativeTreatments', 'medicationCareGiver_himself', 'medicationCareGiver_wife',
        'medicationCareGiver_daughter', 'medicationCareGiver_son', 'medicationAdherence', 'sourceOfMedications_primary',
        'sourceOfMedications_hospital', 'sourceOfMedications_private',
        'adlBathing', 'adlDressing', 'adlToileting', 'adlEating', 'adlMoving',
        'iadlCooking', 'iadlShopping', 'iadlHandlingMoney', 'iadlUsingTelephone', 'iadlTakingMedications',
        'numberOfFalls', 'unsteadyWalking', 'walkingAids_none', 'walkingAids_cane', 'walkingAids_walker', 'walkingAids_wheelchair',
        'visionProblems', 'hearingProblems',
        'weightLoss', 'weightLossAmount', 'appetite', 'numberOfMealsPerDay', 'dailyFruitVegetableServings',
        'proteinIntake', 'nutritionalSupplements', 'supplementType',
        'primaryCaregiver_self', 'primaryCaregiver_spouse', 'primaryCaregiver_child', 'primaryCaregiver_other',
        'socialSupport',
        'cbcHb', 'cbcEsr', 'bloodGlucose', 'hba1c', 'renalFunction', 'lipidProfile', 'vitaminD', 'calcium',
        'ecg', 'chestXray', 'boneDensity', 'echo',
        'favoriteLeisureActivities', 'leisureActivitiesSpecify', 'hobbies', 'favoritePlaces_publicParks',
        'favoritePlaces_cafesRestaurants', 'favoritePlaces_religiousPlaces', 'favoritePlaces_shoppingMalls',
        'favoritePlaces_socialClubs', 'favoritePlaces_visitingFriends', 'favoritePlaces_other', 'favoritePlacesOther',
        'leisureFrequency', 'satisfiedWithLeisureTime'
      ]
      fields = [...fields, ...geriatricKeys.map(key => ({ key, label: key }))]
    }
    return fields
  }, [isWomanSelected, isChildSelected, isGeriatricSelected])
  
  const blankState = useMemo<FormState>(() => Object.fromEntries(allFields.map(f => [f.key, ''])), [allFields])
  const [values, setValues] = useState<FormState>(blankState)
  const [treatments, setTreatments] = useState<Treatment[]>([])
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false)
  const [confirmOverwriteOpen, setConfirmOverwriteOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<{ type: 'save' | 'overwrite'; category: 'Child' | 'Woman' | 'Geriatric' } | null>(null)
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'warning'; message: string } | null>(null)

  const isDirty = useMemo(() => {
    if (!editingId || baselineSnapshot === null) return false
    return buildFormSnapshot(values, treatments) !== baselineSnapshot
  }, [editingId, baselineSnapshot, values, treatments])

  const handleChange = (key: string, raw: string) => {
    const spec = BASIC_FIELDS.find(f => f.key === key)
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
    }
    setValues(prev => ({ ...prev, [key]: val }))
  }

  const handleWomanFieldChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }))
  }

  const handleChildFieldChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }))
  }

  const handleGeriatricFieldChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }))
  }







  const handleSave = (category: 'Child' | 'Woman' | 'Geriatric') => {
    setPendingAction({ type: 'save', category })
    setConfirmSaveOpen(true)
  }

  const confirmSave = async () => {
    if (!pendingAction) return
    
    try {
      // Include treatments data in the values
      const valuesWithTreatments = {
        ...values,
        treatments: JSON.stringify(treatments)
      }
      
      // Call onSave but don't let it navigate
      await onSave?.(valuesWithTreatments, pendingAction.category)
      setNotification({ type: 'success', message: `${pendingAction.category} data saved successfully` })
      
      // Clear form after successful save
      setValues(blankState)
      setTreatments([])
      setIsWomanSelected(false)
      setIsChildSelected(false)
      setIsGeriatricSelected(false)
    } catch (error) {
      console.error('Error saving data:', error)
      setNotification({ type: 'error', message: 'Failed to save data' })
    } finally {
      setConfirmSaveOpen(false)
      setPendingAction(null)
    }
  }

  const handleOverwrite = (category: 'Child' | 'Woman' | 'Geriatric') => {
    setPendingAction({ type: 'overwrite', category })
    setConfirmOverwriteOpen(true)
  }

  const confirmOverwrite = async () => {
    if (!pendingAction) return
    
    try {
      // Include treatments data in the values
      const valuesWithTreatments = {
        ...values,
        treatments: JSON.stringify(treatments)
      }
      
      // Call onOverwrite to update existing record
      await onOverwrite?.(valuesWithTreatments, pendingAction.category)
      setNotification({ type: 'success', message: `${pendingAction.category} data updated successfully` })
      
      // Clear form after successful overwrite (same as save)
      setValues(blankState)
      setTreatments([])
      setIsWomanSelected(false)
      setIsChildSelected(false)
      setIsGeriatricSelected(false)
    } catch (error) {
      console.error('Error updating record:', error)
      setNotification({ type: 'error', message: 'Failed to update record' })
    } finally {
      setConfirmOverwriteOpen(false)
      setPendingAction(null)
    }
  }

  const handleClear = () => {
    setConfirmOpen(true)
  }

  const confirmClear = () => {
    setValues(blankState)
    setIsWomanSelected(false)
    setIsChildSelected(false)
    setIsGeriatricSelected(false)
    setConfirmOpen(false)
  }

  const selectedCategory = getSelectedCategory()

  const renderCategoryFields = () => {
    if (isWomanSelected) {
      return (
        <WomanFields
          values={values}
          onFieldChange={handleWomanFieldChange}
          onCloseAll={handleCloseAllSections}
          treatments={treatments}
          onTreatmentsChange={setTreatments}
        />
      )
    }

    if (isChildSelected) {
      return (
        <ChildFields
          values={values}
          onFieldChange={handleChildFieldChange}
          onCloseAll={handleCloseAllSections}
          treatments={treatments}
          onTreatmentsChange={setTreatments}
        />
      )
    }

    if (isGeriatricSelected) {
      return (
        <GeriatricFields
          values={values}
          onFieldChange={handleGeriatricFieldChange}
          onCloseAll={handleCloseAllSections}
          treatments={treatments}
          onTreatmentsChange={setTreatments}
        />
      )
    }

    return null
  }

  const renderCategoryActions = () => {
    if (!selectedCategory) return null

    return (
      <InputDataActions
        category={selectedCategory}
        onSave={() => handleSave(selectedCategory)}
        onClear={handleClear}
        onCloseAll={handleCloseAllSections}
        onOverwrite={() => handleOverwrite(selectedCategory)}
        isEditing={!!editingId}
        saveDisabled={!!editingId && !isDirty}
        updateDisabled={!!editingId && !isDirty}
        fixed={!inModal}
        embedded={inModal}
      />
    )
  }

  const formContent = (
    <>
      {BASIC_FIELDS.map((field) => (
        <div key={field.key} className={styles.basicField}>
          <label className={styles.label}><Bi>{field.label}</Bi></label>
          <input
            className={styles.input}
            type={field.kind === 'date' ? 'date' : 'text'}
            value={values[field.key] || ''}
            onChange={(e) => handleChange(field.key, e.target.value)}
            placeholder={`Enter ${field.label.toLowerCase()}...`}
            lang="auto"
          />
        </div>
      ))}

      <InputDataCategory
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        disabled={!!editingId}
      />

      {renderCategoryFields()}
      {!inModal && renderCategoryActions()}
    </>
  )

  return (
    <div className={`${styles.wrapper} ${inModal ? styles.wrapperModal : ''}`} dir="ltr">
      {inModal ? (
        <>
          <div className={styles.scrollContent}><Bi>{formContent}</Bi></div>
          {renderCategoryActions()}
        </>
      ) : (
        formContent
      )}

      <Confirmation
        open={confirmOpen}
        title="Confirm Clear"
        message="Do you want to clear all form data?"
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmClear}
        onCancel={() => setConfirmOpen(false)}
      />

      <Confirmation
        open={confirmSaveOpen}
        title="Confirm Save"
        message={`Do you want to save new ${pendingAction?.category || ''} data?`}
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmSave}
        onCancel={() => {
          setConfirmSaveOpen(false)
          setPendingAction(null)
        }}
      />

      <Confirmation
        open={confirmOverwriteOpen}
        title="Confirm Overwrite"
        message={`Do you want to update existing ${pendingAction?.category || ''} data?`}
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmOverwrite}
        onCancel={() => {
          setConfirmOverwriteOpen(false)
          setPendingAction(null)
        }}
      />

      <ModalNotification
        isOpen={!!notification}
        type={notification?.type || 'success'}
        message={notification?.message || ''}
        onClose={() => setNotification(null)}
      />
    </div>
  )
}


