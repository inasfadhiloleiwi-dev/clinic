import { useState, useEffect } from 'react'
import styles from './Prescription.module.css'
import { loadRecords } from '../../lib/patients'
import { DATA_PULLED_EVENT } from '../../services/dataSyncCoordinator'
import type { SavedRecord } from '../../lib/patients'
import { Bi } from '../../i18n/bi'

type Treatment = {
  id: number
  dragName: string
  weight: string
  dose: string
  period: string
  notes: string
}

type PrescriptionForm = {
  name: string
  age: string
  date: string
  patientTreatment: Treatment[]
}

const getTodayYYYYMMDD = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function Prescription() {
  const [formData, setFormData] = useState<PrescriptionForm>({
    name: '',
    age: '',
    date: '',
    patientTreatment: []
  })
  const [records, setRecords] = useState<SavedRecord[]>([])
  const [nameSuggestions, setNameSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1)

  // Load records on component mount
  useEffect(() => {
    const loadRecordsData = async () => {
      try {
        const loadedRecords = await loadRecords()
        setRecords(loadedRecords)
      } catch (error) {
        console.error('Error loading records:', error)
      }
    }
    
    loadRecordsData()
    window.addEventListener(DATA_PULLED_EVENT, loadRecordsData)
    window.addEventListener('focus', loadRecordsData)
    
    // Set current date as default (Gregorian calendar)
    const formattedToday = getTodayYYYYMMDD();
    setFormData(prev => ({
      ...prev,
      date: formattedToday
    }))
    return () => {
      window.removeEventListener(DATA_PULLED_EVENT, loadRecordsData)
      window.removeEventListener('focus', loadRecordsData)
    }
  }, [])

  // Filter records by name and update suggestions
  useEffect(() => {
    if (formData.name.trim()) {
      const filteredNames = records
        .filter(record => 
          record.values.name && 
          record.values.name.toLowerCase().includes(formData.name.toLowerCase())
        )
        .map(record => record.values.name)
        .filter((name, index, arr) => arr.indexOf(name) === index) // Remove duplicates
        .slice(0, 5) // Limit to 5 suggestions
      
      setNameSuggestions(filteredNames)
      setShowSuggestions(filteredNames.length > 0)
    } else {
      setNameSuggestions([])
      setShowSuggestions(false)
    }
  }, [formData.name, records])

  // Show message if no records are available
  const hasRecords = records.length > 0

  // Auto-populate fields when name is selected
  const handleNameSelect = async (selectedName: string) => {
    setShowSuggestions(false)
    // Read the latest saved file, so treatments just added to the patient appear at once.
    let latest = records
    try {
      latest = await loadRecords()
      setRecords(latest)
    } catch (error) {
      console.error('Error reloading records:', error)
    }
    const matchingRecord = latest.find(record => 
      record.values.name === selectedName
    )

    if (matchingRecord) {
      // Parse treatments data if available
      let treatmentsData: Treatment[] = []
      if (matchingRecord.values.treatments) {
        try {
          const parsedTreatments = JSON.parse(matchingRecord.values.treatments)
          if (Array.isArray(parsedTreatments)) {
            treatmentsData = parsedTreatments.map((treatment: any, index: number) => ({
              id: index + 1,
              dragName: treatment.dragName || '',
              weight: treatment.weight || '',
              dose: treatment.dose || '',
              period: treatment.period || '',
              notes: treatment.notes || ''
            }))
          }
        } catch (error) {
          console.error('Error parsing treatments:', error)
        }
      }

      setFormData({
        name: matchingRecord.values.name || '',
        age: matchingRecord.values.age || '',
        date: formData.date, // Keep current date, don't change it
        patientTreatment: treatmentsData
      })
    }
    setShowSuggestions(false)
  }

  // Handle input changes
  const handleInputChange = (field: keyof PrescriptionForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Reset suggestion selection when typing
    if (field === 'name') {
      setSelectedSuggestionIndex(-1)
    }
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you can add logic to save or print the prescription
    console.log('Prescription Data:', formData)
  }

  // Handle print prescription
  const handlePrint = () => {
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      const prescriptionContent = document.querySelector(`.${styles.prescriptionPreview}`)
      if (prescriptionContent) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Prescription</title>
              <style>
                                 body {
                   margin: 0;
                   padding: 0;
                   font-family: 'Palatino Linotype', 'Book Antiqua', Palatino, Tahoma, serif;
                   background: white;
                   direction: rtl;
                 }
                                 .prescription-container {
                   width: 100%;
                   max-width: 595px;
                   margin: 0 auto;
                   position: relative;
                   size: A5;
                   aspect-ratio: 1 / 1.414;
                 }
                                 .prescription-image {
                   width: 100%;
                   height: auto;
                   aspect-ratio: 1 / 1.414;
                   object-fit: contain;
                 }
                .prescription-overlay {
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  pointer-events: none;
                }
                
                .infoBar {
                  position: absolute;
                  top: 21.5%;
                  left: 3%;
                  right: 3%;
                  background: white;
                  border-radius: 8px;
                  padding: 0.5rem;
                  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                  z-index: 20;
                  direction: rtl;
                }
                
                .infoTable {
                  width: 100%;
                  border-collapse: collapse;
                  font-size: 1rem;
                  background: white;
                  border-radius: 8px;
                  overflow: hidden;
                }
                
                .infoTable th {
                  background: #6f42c1;
                  color: white;
                  padding: 0.75rem 1rem;
                  text-align: center;
                  font-weight: bold;
                  font-size: 1rem;
                  border: 1px solid #5a32a3;
                }
                
                .infoBar {
                  position: absolute;
                  top: 21.5%;
                  left: 1%;
                  right: 1%;
                  background: white;
                  border-radius: 8px;
                  padding: 0.5rem;
                  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                  z-index: 20;
                  direction: rtl;
                }
                
                .infoTable {
                  width: 100%;
                  border-collapse: collapse;
                  font-size: 1rem;
                  background: white;
                  border-radius: 8px;
                  overflow: hidden;
                }
                
                .infoTable th {
                  background: #6f42c1;
                  color: white;
                  padding: 0.2rem 0;
                  text-align: center;
                  font-weight: bold;
                  font-size: 1rem;
                  border: 1px solid #5a32a3;
                }
                
                .infoTable td {
                  padding: 0.2rem 0rem;
                  text-align: center;
                  border: 1px solid #e1e5e9;
                  font-size: 1rem;
                  font-weight: bold;
                  background: white;
                  color: #333;
                }
                
                .rxBar {
                  position: absolute;
                  top: 31%;
                  left: 1%;
                  right: 1%;
                  border-radius: 8px;
                  margin-left: 1.5rem;
                  padding: 0.2rem;
                  z-index: 20;
                  direction: ltr;
                  display: flex;
                  align-items: center;
                }
                
                .rxText {
                  font-size: 1.5rem;
                  font-weight: bold;
                  color: #6f42c1;
                  margin-left: 1rem;
                }
                
                .treatmentsTableOverlay {
                  position: absolute;
                  top: 37%;
                  left: 7.6%;
                  right: 1.3%;
                  max-height: 40%;
                  overflow-y: auto;
                  border-radius: 8px;
                  direction: ltr;
                }
                .treatmentsTable {
                  width: 100%;
                  border-collapse: collapse;
                  font-size: 0.8rem;
                  font-weight: bold;
                  background: rgba(255, 255, 255, 0.95);
                  border-radius: 4px;
                  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                  direction: ltr;
                }
                .treatmentsTable th {
                  background: #6f42c1;
                  color: white;
                  padding: 0.4rem 0.3rem;
                  text-align: center;
                  font-weight: bold;
                  font-size: 0.7rem;
                  border: 1px solid #5a32a3;
                  direction: ltr;
                }
                .treatmentsTable td {
                  padding: 0.3rem 0.2rem;
                  text-align: center;
                  border: 1px solid #e1e5e9;
                  font-size: 0.7rem;
                  font-weight: bold;
                  background: white;
                  direction: ltr;
                }
                .treatmentsTable tr:nth-child(even) td {
                  background: #f8f9fa;
                }
                .emptyTreatment {
                  color: #999;
                  font-style: italic;
                  text-align: center;
                  padding: 1rem;
                  font-size: 0.9rem;
                }
                                 @media print {
                   body { 
                     margin: 0; 
                     size: A5;
                     page-size: A5;
                     direction: rtl;
                   }
                   .prescription-container { 
                     page-break-inside: avoid;
                     size: A5;
                     page-size: A5;
                     aspect-ratio: 1 / 1.414;
                   }
                   .prescription-image {
                     width: 100%;
                     height: auto;
                     aspect-ratio: 1 / 1.414;
                   }
                   @page {
                     size: A5;
                     margin: 5mm;
                   }
                 }
              </style>
            </head>
            <body>
              <div class="prescription-container">
                <img src="${window.location.origin}${import.meta.env.BASE_URL}prescription.png" alt="Prescription Template" class="prescription-image" />
                <div class="prescription-overlay">
                  <div class="infoBar">
                    <table class="infoTable">
                      <thead>
                        <tr>
                          <th>اسم المريض</th>
                          <th>العمر</th>
                          <th>التاريخ</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>${formData.name || '________________'}</td>
                          <td>${formData.age || '____'}</td>
                          <td>${formData.date || '____/____/____'}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div class="rxBar">
                    <span class="rxText">Rx:</span>
                  </div>
                  
                  <div class="treatmentsTableOverlay">
                    ${formData.patientTreatment.length > 0 ? `
                      <table class="treatmentsTable">
                        <thead>
                          <tr>
                            <th>No.</th>
                            <th>Drug Name</th>
                            <th>Weight</th>
                            <th>Dose</th>
                            <th>Period</th>
                            <th>Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${formData.patientTreatment.map((treatment) => `
                            <tr>
                              <td>${treatment.id}</td>
                              <td>${treatment.dragName}</td>
                              <td>${treatment.weight || '-'}</td>
                              <td>${treatment.dose || '-'}</td>
                              <td>${treatment.period || '-'}</td>
                              <td>${treatment.notes || '-'}</td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    ` : '<div class="emptyTreatment">No treatments prescribed</div>'}
                  </div>
                </div>
              </div>
            </body>
          </html>
        `)
        printWindow.document.close()
        printWindow.focus()
        setTimeout(() => {
          printWindow.print()
          printWindow.close()
        }, 500)
      }
    }
  }

  // Handle click outside suggestions
  const handleClickOutside = () => {
    if (showSuggestions) {
      setShowSuggestions(false)
    }
  }



  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedSuggestionIndex(prev => 
          prev < nameSuggestions.length - 1 ? prev + 1 : 0
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedSuggestionIndex(prev => 
          prev > 0 ? prev - 1 : nameSuggestions.length - 1
        )
        break
      case 'Enter':
        e.preventDefault()
        if (selectedSuggestionIndex >= 0 && nameSuggestions[selectedSuggestionIndex]) {
          void handleNameSelect(nameSuggestions[selectedSuggestionIndex])
        }
        break
      case 'Escape':
        setShowSuggestions(false)
        setSelectedSuggestionIndex(-1)
        break
    }
  }

      return (
      <div className={styles.wrapper} dir="ltr">
        <div className={styles.content}>
          
          {!hasRecords && (
            <div className={styles.noDataMessage}>
              <p><Bi>No stored data found. Please add patient data first from the Patients page.</Bi></p>
            </div>
          )}
          
          <div className={styles.pageLayout}>
            <div className={styles.leftSection}>
              <form onSubmit={handleSubmit} className={styles.form} onClick={handleClickOutside}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                <span className={styles.icon}>👤</span>
                <Bi>Name</Bi>
              </label>
              <div className={styles.inputContainer}>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  onKeyDown={handleKeyDown}
                  className={styles.input}
                  placeholder="Enter patient name"
                  autoComplete="off"
                />
                {showSuggestions && (
                  <div className={styles.suggestions}>
                    {nameSuggestions.map((name, index) => (
                      <div
                        key={index}
                        className={`${styles.suggestionItem} ${index === selectedSuggestionIndex ? styles.selected : ''}`}
                        onClick={() => void handleNameSelect(name)}
                      >
                        <Bi>{name}</Bi>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="age" className={styles.label}>
                <span className={styles.icon}>🎂</span>
                <Bi>Age</Bi>
              </label>
              <input
                type="text"
                id="age"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                className={styles.input}
                placeholder="Age"
                readOnly
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="date" className={styles.label}>
                <span className={styles.icon}>📅</span>
                <Bi>Date</Bi>
              </label>
              <input
                type="date"
                id="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                className={styles.input}
                placeholder="Date"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                <span className={styles.icon}>💊</span>
                <Bi>Patient Treatment</Bi>
              </label>
              <div className={`${styles.treatmentTable} ${formData.patientTreatment.length === 0 ? styles.empty : ''}`}>
                <div className={styles.tableHeader}>
                  <div className={styles.headerCell}><Bi>No.</Bi></div>
                  <div className={styles.headerCell}><Bi>Drug Name</Bi></div>
                  <div className={styles.headerCell}><Bi>Weight</Bi></div>
                  <div className={styles.headerCell}><Bi>Dose</Bi></div>
                  <div className={styles.headerCell}><Bi>Period</Bi></div>
                  <div className={styles.headerCell}><Bi>Notes</Bi></div>
                </div>
                {formData.patientTreatment.length > 0 && (
                  formData.patientTreatment.map((treatment) => (
                    <div key={treatment.id} className={styles.tableRow}>
                      <div className={styles.numberCell}>{treatment.id}</div>
                      <div className={styles.dataCell}><Bi>{treatment.dragName || 'Select from available t...'}</Bi></div>
                      <div className={styles.dataCell}><Bi>{treatment.weight || 'Auto-filled from treat...'}</Bi></div>
                      <div className={styles.dataCell}><Bi>{treatment.dose || 'Auto-filled from treat...'}</Bi></div>
                      <div className={styles.dataCell}><Bi>{treatment.period || 'Auto-filled from treat...'}</Bi></div>
                      <div className={styles.dataCell}><Bi>{treatment.notes || 'Auto-filled from treatmen'}</Bi></div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className={styles.buttonGroup}>
              <button type="button" onClick={handlePrint} className={styles.submitButton}>
                <span className={styles.icon}>🖨️</span>
                <Bi>Print Prescription</Bi>
              </button>
              <button 
                type="button" 
                className={styles.clearButton}
                onClick={() => {
                  const formattedToday = getTodayYYYYMMDD();
                  setFormData({ name: '', age: '', date: formattedToday, patientTreatment: [] });
                }}
              >
                <span className={styles.icon}>🗑️</span>
                <Bi>Clear Form</Bi>
              </button>
            </div>
          </form>
            </div>
            
            <div className={styles.rightSection}>
              <div className={styles.prescriptionPreview}>
                <div className={styles.prescriptionImage}>
                  <img src={`${import.meta.env.BASE_URL}prescription.png`} alt="Prescription Template" />
                </div>
                <div className={styles.prescriptionOverlay}>
                  {/* Info Bar */}
                  <div className={styles.infoBar}>
                    <table className={styles.infoTable}>
                      <thead>
                        <tr>
                          <th>اسم المريض</th>
                          <th>العمر</th>
                          <th>التاريخ</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><Bi>{formData.name || '________________'}</Bi></td>
                          <td><Bi>{formData.age || '____'}</Bi></td>
                          <td><Bi>{formData.date || '____/____/____'}</Bi></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  {/* RX Bar */}
                  <div className={styles.rxBar}>
                    <span className={styles.rxText}><Bi>Rx:</Bi></span>
                  </div>
                  

                  
                  {/* Treatments Table */}
                  <div className={styles.treatmentsTableOverlay}>
                    {formData.patientTreatment.length > 0 ? (
                      <table className={styles.treatmentsTable}>
                        <thead>
                          <tr>
                            <th><Bi>No.</Bi></th>
                            <th><Bi>Drug Name</Bi></th>
                            <th><Bi>Weight</Bi></th>
                            <th><Bi>Dose</Bi></th>
                            <th><Bi>Period</Bi></th>
                            <th><Bi>Notes</Bi></th>
                          </tr>
                        </thead>
                        <tbody>
                          {formData.patientTreatment.map((treatment) => (
                            <tr key={treatment.id}>
                              <td>{treatment.id}</td>
                              <td><Bi>{treatment.dragName}</Bi></td>
                              <td><Bi>{treatment.weight || '-'}</Bi></td>
                              <td><Bi>{treatment.dose || '-'}</Bi></td>
                              <td><Bi>{treatment.period || '-'}</Bi></td>
                              <td><Bi>{treatment.notes || '-'}</Bi></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className={styles.emptyTreatment}><Bi>No treatments prescribed</Bi></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}
