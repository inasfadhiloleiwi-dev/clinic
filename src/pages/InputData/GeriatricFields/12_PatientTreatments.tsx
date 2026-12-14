import React, { useState, useEffect } from 'react'
import styles from './GeriatricFields.module.css'
import { loadTreatments } from '../../../lib/treatments'
import Confirmation from '../../../components/ModalConfirmation/ModalConfirmation'
import ModalNotification from '../../../components/modalNotification/ModalNotification'
import { Bi } from '../../../i18n/bi'
import { attr } from '../../../i18n/translate'

type Treatment = {
  id: number
  dragName: string
  weight: string
  dose: string
  period: string
  notes: string
}

type PatientTreatmentsProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
  treatments?: Treatment[]
  onTreatmentsChange?: (treatments: Treatment[]) => void
}

export default function PatientTreatments({ 
   
  expandedSections, 
  toggleSection, 
  treatments: externalTreatments, 
  onTreatmentsChange 
}: PatientTreatmentsProps) {
  const [internalTreatments, setInternalTreatments] = useState<Treatment[]>([])
  const [drugSuggestions, setDrugSuggestions] = useState<string[]>([])
  const [allDrugs, setAllDrugs] = useState<string[]>([])
  // Drugs the pharmacy marked as not available right now.
  const [unavailableDrugs, setUnavailableDrugs] = useState<Set<string>>(new Set())
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [currentTreatmentIndex, setCurrentTreatmentIndex] = useState(-1)
  const [savedTreatmentsData, setSavedTreatmentsData] = useState<{ [key: string]: Treatment }>({})
  const [suggestionsPosition, setSuggestionsPosition] = useState({ top: 0, left: 0, width: 0 })
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [treatmentToDelete, setTreatmentToDelete] = useState<number | null>(null)
  const [showNotification, setShowNotification] = useState(false)

  // Use external treatments if provided, otherwise use internal state
  const treatments = externalTreatments || internalTreatments
  const setTreatments = (newTreatments: Treatment[]) => {
    if (externalTreatments && onTreatmentsChange) {
      onTreatmentsChange(newTreatments)
    } else {
      setInternalTreatments(newTreatments)
    }
  }

  // Load stored treatments on component mount
  useEffect(() => {
    const loadData = async () => {
      await loadStoredTreatments()
      await loadDrugSuggestions()
    }
    loadData()
  }, [])

  const loadStoredTreatments = async () => {
    try {
      const savedTreatments = await loadTreatments()
      // Create a map of drug names to their full treatment data
      const treatmentsMap: { [key: string]: Treatment } = {}
      savedTreatments.forEach(saved => {
        const treatment = saved.values as Record<string, unknown>
        if (treatment.dragName && typeof treatment.dragName === 'string' && treatment.dragName.trim()) {
          treatmentsMap[treatment.dragName.trim().toLowerCase()] = {
            id: typeof treatment.id === 'number' ? treatment.id : 0,
            dragName: treatment.dragName,
            weight: typeof treatment.weight === 'string' ? treatment.weight : '',
            dose: typeof treatment.dose === 'string' ? treatment.dose : '',
            period: typeof treatment.period === 'string' ? treatment.period : '',
            notes: typeof treatment.notes === 'string' ? treatment.notes : ''
          }
        }
      })
      setSavedTreatmentsData(treatmentsMap)
    } catch (error) {
      console.error('Error loading treatments:', error)
    }
  }

  const loadDrugSuggestions = async () => {
    try {
      const savedTreatments = await loadTreatments()
      // Extract unique drug names from saved treatments
      const drugNames = new Set<string>()
      const unavailable = new Set<string>()
      savedTreatments.forEach(treatment => {
        const dragName = treatment.values.dragName
        if (dragName && dragName.trim()) {
          drugNames.add(dragName.trim())
          if (treatment.values.available === 'No') unavailable.add(dragName.trim())
        }
      })
      setUnavailableDrugs(unavailable)
      // Available drugs first, then the ones the pharmacy does not have.
      const uniqueDrugs = Array.from(drugNames).sort(
        (a, b) => Number(unavailable.has(a)) - Number(unavailable.has(b)) || a.localeCompare(b),
      )
      setAllDrugs(uniqueDrugs)
      setDrugSuggestions(uniqueDrugs)
    } catch (error) {
      console.error('Error loading drug suggestions:', error)
    }
  }

  const addTreatment = () => {
    // Generate next ID
    const nextId = treatments.length > 0 ? Math.max(...treatments.map(t => t.id)) + 1 : 1
    
    const newTreatment: Treatment = {
      id: nextId,
      dragName: '',
      weight: '',
      dose: '',
      period: '',
      notes: ''
    }
    setTreatments([...treatments, newTreatment])
  }

  const handleDeleteClick = (index: number) => {
    setTreatmentToDelete(index)
    setShowConfirmation(true)
  }

  const confirmDelete = () => {
    if (treatmentToDelete !== null) {
      const updatedTreatments = treatments.filter((_, i) => i !== treatmentToDelete)
      
      // Re-number treatments after deletion
      const renumberedTreatments = updatedTreatments.map((treatment, index) => ({
        ...treatment,
        id: index + 1
      }))
      
      setTreatments(renumberedTreatments)
      setShowConfirmation(false)
      setTreatmentToDelete(null)
      setShowNotification(true)
    }
  }

  const cancelDelete = () => {
    setShowConfirmation(false)
    setTreatmentToDelete(null)
  }

  const updateTreatment = (index: number, field: keyof Treatment, value: string) => {
    const updatedTreatments = [...treatments]
    updatedTreatments[index] = { ...updatedTreatments[index], [field]: value }
    setTreatments(updatedTreatments)
  }

  const autoFillTreatment = (index: number, drugName: string) => {
    const drugKey = drugName.trim().toLowerCase()
    const savedTreatment = savedTreatmentsData[drugKey]
    
    if (savedTreatment) {
      const updatedTreatments = [...treatments]
      updatedTreatments[index] = {
        ...updatedTreatments[index], // Keep existing ID
        dragName: drugName,
        weight: savedTreatment.weight || '',
        dose: savedTreatment.dose || '',
        period: savedTreatment.period || '',
        notes: savedTreatment.notes || ''
      }
      setTreatments(updatedTreatments)
    }
  }

  const handleDrugInputChange = (index: number, value: string, event?: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTreatmentIndex(index)
    updateTreatment(index, 'dragName', value)
    
    if (value.length > 0) {
      const filtered = allDrugs.filter(drug => 
        drug.toLowerCase().includes(value.toLowerCase())
      )
      setDrugSuggestions(filtered)
      setShowSuggestions(true)
      
      // Calculate position for suggestions
      if (event?.target) {
        const rect = event.target.getBoundingClientRect()
        setSuggestionsPosition({
          top: rect.bottom + window.scrollY + 5,
          left: rect.left + window.scrollX,
          width: rect.width
        })
      }
    } else {
      setShowSuggestions(false)
    }
  }

  const selectDrug = (drug: string) => {
    if (currentTreatmentIndex >= 0) {
      // Auto-fill the treatment when a drug is selected
      autoFillTreatment(currentTreatmentIndex, drug)
    }
    setShowSuggestions(false)
  }

  const handleClickOutside = () => {
    setShowSuggestions(false)
  }

  useEffect(() => {
    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [])

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeaderGreen}
        onClick={() => toggleSection('patientTreatments')}
        aria-expanded={expandedSections.patientTreatments}
      >
        <span><Bi>12. Patient Treatments</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.patientTreatments ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.patientTreatments ? styles.expanded : ''}`}>
        <div className={styles.treatmentsContainer}>
          <div className={styles.treatmentsHeader}>
            <h3><Bi>💊 Patient Treatments</Bi></h3>
            <div className={styles.headerButtons}>
              <button 
                className={styles.addButton}
                onClick={addTreatment}
                type="button"
              >
                <Bi>➕ Add Treatment</Bi>
              </button>
            </div>
          </div>

          {treatments.length === 0 ? (
            <div className={styles.emptyState}>
              <p><Bi>No treatments added yet. Click "Add Treatment" to select from available treatments.</Bi></p>
            </div>
          ) : (
            <div className={styles.treatmentsList}>
              {treatments.map((treatment, index) => (
                <div key={treatment.id} className={styles.treatmentRow}>
                  <div className={styles.treatmentFields}>
                    {/* Treatment Number */}
                    <div className={styles.fieldContainer}>
                      <label className={styles.fieldLabel}><Bi>No.</Bi></label>
                      <div className={styles.numberValue}>{treatment.id}</div>
                    </div>
                    
                    {/* Drug Name Field */}
                    <div className={styles.fieldContainer}>
                      <label className={styles.fieldLabel}><Bi>Drug Name</Bi></label>
                      <div className={styles.autocompleteContainer}>
                        <input
                          type="text"
                          className={styles.fieldInput}
                          value={treatment.dragName}
                          onChange={(e) => handleDrugInputChange(index, e.target.value, e)}
                          placeholder="Select from available treatments..."
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                    </div>

                    {/* Weight Field */}
                    <div className={styles.fieldContainer}>
                      <label className={styles.fieldLabel}><Bi>Weight</Bi></label>
                      <input
                        type="text"
                        className={styles.fieldInput}
                        value={treatment.weight}
                        onChange={(e) => updateTreatment(index, 'weight', e.target.value)}
                        placeholder="Auto-filled from treatment"
                      />
                    </div>

                    {/* Dose Field */}
                    <div className={styles.fieldContainer}>
                      <label className={styles.fieldLabel}><Bi>Dose</Bi></label>
                      <input
                        type="text"
                        className={styles.fieldInput}
                        value={treatment.dose}
                        onChange={(e) => updateTreatment(index, 'dose', e.target.value)}
                        placeholder="Auto-filled from treatment"
                      />
                    </div>

                    {/* Period Field */}
                    <div className={styles.fieldContainer}>
                      <label className={styles.fieldLabel}><Bi>Period</Bi></label>
                      <input
                        type="text"
                        className={styles.fieldInput}
                        value={treatment.period}
                        onChange={(e) => updateTreatment(index, 'period', e.target.value)}
                        placeholder="Auto-filled from treatment"
                      />
                    </div>

                    {/* Notes Field */}
                    <div className={styles.fieldContainer}>
                      <label className={styles.fieldLabel}><Bi>Notes</Bi></label>
                      <textarea
                        className={styles.notesTextarea}
                        value={treatment.notes}
                        onChange={(e) => updateTreatment(index, 'notes', e.target.value)}
                        placeholder="Auto-filled from treatment"
                        rows={2}
                      />
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    className={styles.removeButton}
                    onClick={() => handleDeleteClick(index)}
                    type="button"
                    title={attr("Remove treatment")}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {/* Global Suggestions List */}
          {showSuggestions && drugSuggestions.length > 0 && (
            <div 
              className={styles.suggestionsList}
              style={{
                top: `${suggestionsPosition.top}px`,
                left: `${suggestionsPosition.left}px`,
                width: `${suggestionsPosition.width}px`
              }}
            >
              {drugSuggestions.slice(0, 5).map((drug, drugIndex) => (
                <div
                  key={drugIndex}
                  className={styles.suggestionItem}
                  onClick={() => selectDrug(drug)}
                >
                  <Bi>{drug}</Bi>
                  {unavailableDrugs.has(drug) ? (
                    <span style={{ color: '#b91c1c', fontSize: '0.8em', marginInlineStart: 6 }}>⚠️ غير متوفر</span>
                  ) : (
                    <span style={{ color: '#0f766e', fontSize: '0.8em', marginInlineStart: 6 }}>✓ متوفر</span>
                  )}
                </div>
              ))}
            </div>
          )}
          
          {/* Confirmation Modal */}
          <Confirmation
            open={showConfirmation}
            title="Delete Treatment"
            message="Are you sure you want to delete this treatment?"
            confirmLabel="Yes"
            cancelLabel="No"
            onConfirm={confirmDelete}
            onCancel={cancelDelete}
          />
          
          {/* Success Notification */}
          <ModalNotification
            isOpen={showNotification}
            message="Treatment deleted successfully!"
            type="success"
            onClose={() => setShowNotification(false)}
            duration={3000}
          />
        </div>
      </div>
    </div>
  )
}
