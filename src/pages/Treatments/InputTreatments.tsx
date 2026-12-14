import { Fragment, useMemo, useState, useEffect } from 'react'
import styles from './InputTreatments.module.css'
import Confirmation from '../../components/ModalConfirmation/ModalConfirmation'
import ModalNotification from '../../components/modalNotification/ModalNotification'
import type { TreatmentFormState } from '../../lib/treatments'
import { Bi } from '../../i18n/bi'

type FieldKind =
  | 'text'
  | 'number'
  | 'textarea'
  | 'select'

type Field = { key: string; label: string; kind?: FieldKind; options?: string[] }

const FIELDS: Field[] = [
  { key: 'dragName', label: 'Drag Name', kind: 'text' },
  { key: 'weight', label: 'Weight', kind: 'number' },
  { key: 'dose', label: 'Dose', kind: 'text' },
  { key: 'period', label: 'Period', kind: 'text' },
  { key: 'form', label: 'Form', kind: 'select', options: ['', 'Tablet', 'Capsule', 'Syrup', 'Injection', 'Drops', 'Cream / Ointment', 'Suppository', 'Inhaler', 'Sachet', 'Other'] },
  { key: 'available', label: 'Available', kind: 'select', options: ['Yes', 'No'] },
  { key: 'quantity', label: 'Quantity', kind: 'text' },
  { key: 'notes', label: 'Notes', kind: 'textarea' },
]

type FormState = Record<string, string>

type InputTreatmentsPageProps = {
  editingId?: string
  initialValues?: TreatmentFormState
  onSave?: (values: TreatmentFormState, editingId?: string, category?: 'treatments') => void
}

export default function InputTreatmentsPage({ editingId, initialValues, onSave }: InputTreatmentsPageProps) {
  const blankState = useMemo<FormState>(
    () => Object.fromEntries(FIELDS.map((f) => [f.key, f.key === 'available' ? 'Yes' : ''])),
    [],
  )
  const [values, setValues] = useState<FormState>(initialValues ?? blankState)
  const [baselineSnapshot, setBaselineSnapshot] = useState<string | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'warning'; message: string } | null>(null)

  useEffect(() => {
    if (editingId && initialValues) {
      setValues(initialValues)
      setBaselineSnapshot(JSON.stringify(initialValues))
    } else if (!editingId) {
      setValues(blankState)
      setBaselineSnapshot(null)
    }
  }, [editingId, initialValues, blankState])

  const isDirty = useMemo(() => {
    if (!editingId || baselineSnapshot === null) return false
    return JSON.stringify(values) !== baselineSnapshot
  }, [editingId, baselineSnapshot, values])

  const hasFormContent = useMemo(
    () => FIELDS.some((field) => (values[field.key] ?? '').trim() !== ''),
    [values],
  )

  const saveDisabled = editingId ? !isDirty : !hasFormContent

  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'weight') {
      // Allow only numbers and decimal point for weight
      val = raw.replace(/[^0-9.]/g, '')
    }
    setValues(prev => ({ ...prev, [key]: val }))
    
    // Auto-resize textarea for notes field
    if (key === 'notes') {
      const textarea = document.querySelector(`textarea[data-field="${key}"]`) as HTMLTextAreaElement
      if (textarea) {
        textarea.style.height = 'auto'
        textarea.style.height = textarea.scrollHeight + 'px'
      }
    }
  }

  const handleSave = () => {
    try {
      onSave?.(values, editingId, 'treatments')
      setNotification({ type: 'success', message: editingId ? 'Treatment updated successfully!' : 'Treatment saved successfully!' })
      // Clear form after successful save (both for new and edit)
      setValues(blankState)
    } catch (error) {
      setNotification({ type: 'error', message: 'Failed to save treatment. Please try again.' })
    }
  }

  const handleClear = () => {
    setConfirmOpen(true)
  }

  const confirmClear = () => {
    setValues(blankState)
    setConfirmOpen(false)
  }

  return (
    <div className={styles.wrapper} dir="ltr">
      <div className={styles.grid}>
        {FIELDS.map((field) => (
          <Fragment key={field.key}>
            <div key={field.key + '-label'} className={styles.cellLabel}>
              <Bi>{field.label}</Bi>
            </div>
            <div key={field.key + '-input'} className={styles.cellInput}>
              {field.kind === 'textarea' ? (
                <textarea
                  className={styles.textarea}
                  value={values[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  data-field={field.key}
                  lang="auto"
                />
              ) : field.kind === 'select' ? (
                <select
                  className={styles.input}
                  value={values[field.key] ?? ''}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                >
                  {field.key !== 'available' && field.options?.[0] !== '' && <option value=""></option>}
                  {(field.options ?? []).map((o) => (
                    <option key={o} value={o}>
                      {o === 'Yes' ? 'Yes · متوفر' : o === 'No' ? 'No · غير متوفر' : o}
                    </option>
                  ))}
                </select>
              ) : field.kind === 'number' ? (
                <input
                  className={styles.input}
                  type="number"
                  value={values[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  lang="auto"
                />
              ) : (
                <input
                  className={styles.input}
                  value={values[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  lang="auto"
                />
              )}
            </div>
          </Fragment>
        ))}
      </div>

      <div className={styles.actionsRow}>
        <button
          type="button"
          className={styles.saveButton}
          onClick={handleSave}
          disabled={saveDisabled}
        >
          💾 <Bi>{editingId ? 'Update' : 'Save'}</Bi>
        </button>
        <button type="button" className={styles.clearButton} onClick={handleClear}>
          <Bi>🗑️ Clear</Bi>
        </button>
      </div>

      <Confirmation
        open={confirmOpen}
        title="Confirm Clear"
        message="Do you want to clear all form data?"
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmClear}
        onCancel={() => setConfirmOpen(false)}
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


