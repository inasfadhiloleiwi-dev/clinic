import { useEffect, useMemo, useState } from 'react'
import { DATA_PULLED_EVENT } from '../../services/dataSyncCoordinator'
import styles from './StorageTreatments.module.css'
import Confirmation from '../../components/ModalConfirmation/ModalConfirmation'
import ModalNotification from '../../components/modalNotification/ModalNotification'
import {
  loadTreatments,
  deleteTreatment,
  saveTreatments,
  type SavedTreatment,
  type TreatmentFormState,
} from '../../lib/treatments'
import InputTreatments from './InputTreatments'
import FullModal from '../../components/FullModal/FullModal'
import PageHeaderNavigation from '../../components/navigationpage/HeaderNavigation'
import FilterSearch from '../../components/Filter_Search/FilterSearch'
import { buildSearchSuggestions, isFieldFilterActive } from '../../lib/filterSearchHelpers'
import Table, { type TableColumn } from '../../components/table/Table'
import tableStyles from '../../components/table/Table.module.css'
import { saveAs } from 'file-saver'
import { loadXlsx } from '../../lib/xlsxLoader'
import Spinner from '../../components/Spinner/Spinner'

type StorageTreatmentsProps = {
  onSaveTreatment?: (
    values: TreatmentFormState,
    editingId?: string,
    category?: 'treatments',
  ) => void | Promise<void>
  externalEditId?: string
  externalEditValues?: TreatmentFormState
  onExternalEditConsumed?: () => void
}

export default function StorageTreatments({
  onSaveTreatment,
  externalEditId,
  externalEditValues,
  onExternalEditConsumed,
}: StorageTreatmentsProps) {
  const [records, setRecords] = useState<SavedTreatment[]>([])
  const [query, setQuery] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [confirmEditId, setConfirmEditId] = useState<string | null>(null)
  const [searchFields, setSearchFields] = useState<string[]>(() => ALL_SEARCHABLE_FIELDS.map(f => f.key))
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'warning'; message: string } | null>(null)
  const [showImportConfirm, setShowImportConfirm] = useState(false)
  const [importData, setImportData] = useState<SavedTreatment[]>([])
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false)
  const [showInputModal, setShowInputModal] = useState(false)
  const [editingId, setEditingId] = useState<string | undefined>(undefined)
  const [editValues, setEditValues] = useState<TreatmentFormState | undefined>(undefined)

  // silent: background refresh after a sync; keeps open forms and selections.
  const refresh = async (silent = false) => {
    try {
      if (!silent) setLoading(true)
      const data = await loadTreatments()
      setRecords(data)
      if (!silent) setSelectedRows([]) // Clear selection after refresh
    } catch (error) {
      console.error('Error loading treatment records:', error)
      setNotification({ type: 'error', message: 'Failed to load treatment data' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { 
    refresh() 
  }, [])

  useEffect(() => {
    const onPulled = () => void refresh(true)
    window.addEventListener(DATA_PULLED_EVENT, onPulled)
    return () => window.removeEventListener(DATA_PULLED_EVENT, onPulled)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!externalEditId || !externalEditValues) return
    setEditingId(externalEditId)
    setEditValues(externalEditValues)
    setShowInputModal(true)
    onExternalEditConsumed?.()
  }, [externalEditId, externalEditValues, onExternalEditConsumed])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return records
    return records.filter((r, index) => {
      const searchableText = searchFields.map(fieldKey => {
        switch (fieldKey) {
          case 'number':
            return String(index + 1)
          case 'dragName':
          case 'weight':
          case 'dose':
          case 'period':
          case 'notes':
            return r.values[fieldKey] || ''
          default:
            return ''
        }
      }).join(' ').toLowerCase()
      
      return searchableText.includes(q)
    })
  }, [records, query, searchFields])

  const searchSuggestions = useMemo(() => {
    const values: string[] = []
    records.forEach((r, index) => {
      values.push(String(index + 1))
      FIELD_DEFS.forEach((f) => {
        values.push(r.values[f.key] || '')
      })
    })
    return buildSearchSuggestions(values, query)
  }, [records, query])

  const handleDelete = (id: string) => {
    setConfirmDeleteId(id)
  }

  const confirmDelete = async () => {
    if (confirmDeleteId) {
      try {
        await deleteTreatment(confirmDeleteId)
        setConfirmDeleteId(null)
        setNotification({ type: 'success', message: 'Treatment record deleted successfully' })
        await refresh()
      } catch (error) {
        console.error('Error deleting treatment record:', error)
        setNotification({ type: 'error', message: 'Failed to delete treatment record' })
      }
    }
  }

  const confirmEdit = () => {
    if (confirmEditId) {
      const record = records.find((r) => r.id === confirmEditId)
      if (record) {
        setEditingId(confirmEditId)
        setEditValues(record.values)
        setShowInputModal(true)
        setNotification({ type: 'success', message: 'Edit mode activated' })
      }
      setConfirmEditId(null)
    }
  }

  const handleOpenInputModal = () => {
    setEditingId(undefined)
    setEditValues(undefined)
    setShowInputModal(true)
  }

  const handleCloseInputModal = () => {
    setShowInputModal(false)
    setEditingId(undefined)
    setEditValues(undefined)
  }

  const handleModalSave = async (
    values: TreatmentFormState,
    id?: string,
    category?: 'treatments',
  ) => {
    if (!onSaveTreatment) return
    await onSaveTreatment(values, id, category)
    await refresh()
    setEditingId(undefined)
    setEditValues(undefined)
  }

  const handleExportExcel = async () => {
    try {
      const XLSX = await loadXlsx()
      // تصدير البيانات كـ Excel
      console.log('Exporting treatments to Excel...')
      
      if (filtered.length === 0) {
        setNotification({ type: 'warning', message: 'No treatment data to export' })
        return
      }

      // تحضير البيانات للتصدير
      const exportData = filtered.map((record, index) => {
        const row: Record<string, string | number> = {
          'No.': index + 1,
        }

        // إضافة حقول العلاج
        FIELD_DEFS.forEach(field => {
          row[field.label] = record.values[field.key] || 'Empty'
        })

        return row
      })

      // إنشاء ورقة عمل Excel
      const worksheet = XLSX.utils.json_to_sheet(exportData)
      
      // إنشاء مصنف Excel
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Treatments')

      // تحويل إلى ملف ثنائي
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })

      // تحميل الملف
      const fileName = `treatments_export.xlsx`
      saveAs(blob, fileName)

      setNotification({ type: 'success', message: 'Treatment data exported to Excel successfully' })
    } catch (error) {
      console.error('Error exporting treatments to Excel:', error)
      setNotification({ type: 'error', message: 'Failed to export treatments to Excel' })
    }
  }

  const handleImportExcel = () => {
    try {
      // إنشاء عنصر input للاختيار الملف
      const fileInput = document.createElement('input')
      fileInput.type = 'file'
      fileInput.accept = '.xlsx,.xls'
      fileInput.style.display = 'none'
      
      fileInput.onchange = async (event) => {
        const target = event.target as HTMLInputElement
        const file = target.files?.[0]
        
        if (!file) {
          setNotification({ type: 'warning', message: 'No file selected' })
          return
        }

        try {
          const XLSX = await loadXlsx()
          // قراءة الملف
          const arrayBuffer = await file.arrayBuffer()
          const workbook = XLSX.read(arrayBuffer, { type: 'array' })
          
          // الحصول على ورقة العمل الأولى
          const sheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[sheetName]
          
          // تحويل البيانات إلى JSON
          const jsonData = XLSX.utils.sheet_to_json(worksheet)
          
          if (jsonData.length === 0) {
            setNotification({ type: 'warning', message: 'No data found in Excel file' })
            return
          }

          // تحويل البيانات إلى تنسيق التطبيق
          const importedRecords: SavedTreatment[] = []
          let successCount = 0
          let errorCount = 0

          for (const row of jsonData) {
            try {
              const rowData = row as Record<string, unknown>
              const values: Record<string, string> = {}
              
              // استخراج قيم حقول العلاج
              FIELD_DEFS.forEach(field => {
                const value = rowData[field.label] || rowData[field.key] || ''
                values[field.key] = value === 'Empty' ? '' : String(value)
              })

              // إنشاء سجل جديد
              const record: SavedTreatment = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                createdAt: 0,
                updatedAt: 0,
                values
              }

              importedRecords.push(record)
              successCount++
            } catch (error) {
              console.error('Error processing row:', error)
              errorCount++
            }
          }

          if (successCount > 0) {
            // عرض نافذة التأكيد مع البيانات المستوردة
            setImportData(importedRecords)
            setShowImportConfirm(true)
            setNotification({ 
              type: 'success', 
              message: `Found ${successCount} treatment records to import${errorCount > 0 ? ` (${errorCount} errors)` : ''}` 
            })
          } else {
            setNotification({ type: 'error', message: 'No valid records found in Excel file' })
          }

        } catch (error) {
          console.error('Error importing Excel file:', error)
          setNotification({ type: 'error', message: 'Failed to import Excel file. Please check file format.' })
        }
      }

      // إضافة العنصر للصفحة وتشغيله
      document.body.appendChild(fileInput)
      fileInput.click()
      
      // تنظيف العنصر بعد الاستخدام
      setTimeout(() => {
        document.body.removeChild(fileInput)
      }, 1000)

    } catch (error) {
      console.error('Error setting up file import:', error)
      setNotification({ type: 'error', message: 'Failed to setup file import' })
    }
  }

  const confirmImport = async (replaceExisting: boolean = false) => {
    try {
      if (importData.length === 0) {
        setNotification({ type: 'error', message: 'No data to import' })
        return
      }

      let updatedRecords: SavedTreatment[]
      
      if (replaceExisting) {
        // استبدال جميع البيانات الموجودة
        updatedRecords = importData
      } else {
        // إضافة البيانات الجديدة إلى الموجودة
        const existingRecords = await loadTreatments()
        updatedRecords = [...importData, ...existingRecords]
      }

      // حفظ البيانات باستخدام API التطبيق
      await saveTreatments(updatedRecords)
      
      // تحديث البيانات المعروضة
      await refresh()
      
      // إغلاق نافذة التأكيد
      setShowImportConfirm(false)
      setImportData([])
      
      setNotification({ 
        type: 'success', 
        message: `Successfully imported ${importData.length} treatment records${replaceExisting ? ' (replaced existing data)' : ''}` 
      })
    } catch (error) {
      console.error('Error confirming import:', error)
      setNotification({ type: 'error', message: 'Failed to import data' })
    }
  }

  // Selection functions
  const handleSelectRow = (id: string) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedRows.length === filtered.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filtered.map(r => r.id))
    }
  }

  const handleBulkDelete = () => {
    if (selectedRows.length === 0) {
      setNotification({ type: 'warning', message: 'No rows selected for deletion' })
      return
    }
    setConfirmBulkDelete(true)
  }

  const confirmBulkDeleteAction = async () => {
    try {
      // Delete all selected rows
      for (const id of selectedRows) {
        await deleteTreatment(id)
      }
      
      setConfirmBulkDelete(false)
      setSelectedRows([])
      setNotification({ 
        type: 'success', 
        message: `Successfully deleted ${selectedRows.length} treatment record(s)` 
      })
      await refresh()
    } catch (error) {
      console.error('Error deleting selected records:', error)
      setNotification({ type: 'error', message: 'Failed to delete selected records' })
    }
  }



  if (loading) {
    return (
      <div className={styles.wrapper} dir="ltr">
        <Spinner centered message="Loading treatment data…" />
      </div>
    )
  }

  return (
    <div className={styles.wrapper} dir="ltr">
      <PageHeaderNavigation
        filterSearch={
          <FilterSearch
            searchQuery={query}
            onSearchChange={setQuery}
            placeholder="Search treatments..."
            filterFields={ALL_SEARCHABLE_FIELDS}
            selectedFieldKeys={searchFields}
            onToggleField={(key, checked) =>
              setSearchFields((prev) =>
                checked ? Array.from(new Set([...prev, key])) : prev.filter((k) => k !== key),
              )
            }
            onSelectAllFields={(selectAll) =>
              setSearchFields(selectAll ? ALL_SEARCHABLE_FIELDS.map((f) => f.key) : [])
            }
            isActive={isFieldFilterActive(ALL_SEARCHABLE_FIELDS, searchFields, query)}
            suggestions={searchSuggestions}
            onSuggestionClick={setQuery}
            onClearFilters={() => {
              setQuery('')
              setSearchFields(ALL_SEARCHABLE_FIELDS.map((f) => f.key))
            }}
          />
        }
        onImportExcel={handleImportExcel}
        onExportExcel={handleExportExcel}
        showReplaceAll={importData.length > 0}
        onReplaceAll={() => confirmImport(true)}
        selectionActions={{
          selectedCount: selectedRows.length,
          onClearSelection: () => setSelectedRows([]),
          onDeleteSelected: handleBulkDelete,
        }}
        primaryAction={{
          label: 'Input Treatment',
          onClick: handleOpenInputModal,
          title: 'Input new treatment',
        }}
      />
      <Table
        data={filtered}
        columns={TREATMENT_TABLE_COLUMNS}
        selection={{
          selectedIds: selectedRows,
          onToggleRow: handleSelectRow,
          onToggleAll: handleSelectAll,
          allSelected: selectedRows.length === filtered.length && filtered.length > 0,
        }}
        onEdit={(id) => setConfirmEditId(id)}
        onDelete={handleDelete}
      />

      <Confirmation
        open={!!confirmDeleteId}
        title="Confirm Delete"
        message="Do you want to delete this treatment record?"
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />

      <Confirmation
        open={!!confirmEditId}
        title="Confirm Edit"
        message="Do you want to edit this treatment record?"
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmEdit}
        onCancel={() => setConfirmEditId(null)}
      />

      <Confirmation
        open={showImportConfirm}
        title="Confirm Import"
        message={`Found ${importData.length} treatment records to import. Do you want to add them to existing data? (You can also use the "Replace All" button to replace all existing data)`}
        confirmLabel="Add to Existing"
        cancelLabel="Cancel"
        onConfirm={() => confirmImport(false)}
        onCancel={() => {
          setShowImportConfirm(false)
          setImportData([])
        }}
      />

      <Confirmation
        open={confirmBulkDelete}
        title="Confirm Bulk Delete"
        message={`Are you sure you want to delete ${selectedRows.length} selected treatment record(s)? This action cannot be undone.`}
        confirmLabel="Delete All"
        cancelLabel="Cancel"
        onConfirm={confirmBulkDeleteAction}
        onCancel={() => setConfirmBulkDelete(false)}
      />

      <ModalNotification
        isOpen={!!notification}
        type={notification?.type || 'success'}
        message={notification?.message || ''}
        onClose={() => setNotification(null)}
      />

      <FullModal
        open={showInputModal}
        title={editingId ? 'Edit Treatment' : 'Input Treatment'}
        onClose={handleCloseInputModal}
      >
        <InputTreatments
          editingId={editingId}
          initialValues={editValues}
          onSave={handleModalSave}
        />
      </FullModal>
    </div>
  )
}

// Treatment fields based on InputTreatments page
const FIELD_DEFS: { key: string; label: string }[] = [
  { key: 'dragName', label: 'Drag Name' },
  { key: 'weight', label: 'Weight' },
  { key: 'dose', label: 'Dose' },
  { key: 'period', label: 'Period' },
  { key: 'form', label: 'Form' },
  { key: 'available', label: 'Available' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'notes', label: 'Notes' },
]

const TREATMENT_TABLE_COLUMNS: TableColumn<SavedTreatment>[] = [
  {
    key: 'number',
    header: 'No.',
    render: (_, index) => index + 1,
    cellClassName: () => tableStyles.numberCell,
  },
  ...FIELD_DEFS.map((f) => ({
    key: f.key,
    header: f.label,
    render: (r: SavedTreatment) => r.values[f.key] || 'Empty',
    cellClassName: (r: SavedTreatment) =>
      !r.values[f.key] || r.values[f.key].trim() === '' ? tableStyles.emptyCell : undefined,
  })),
]

// All searchable fields including metadata
const ALL_SEARCHABLE_FIELDS: { key: string; label: string; type: 'metadata' | 'data' }[] = [
  { key: 'number', label: 'No.', type: 'metadata' },
  { key: 'dragName', label: 'Drag Name', type: 'data' },
  { key: 'weight', label: 'Weight', type: 'data' },
  { key: 'dose', label: 'Dose', type: 'data' },
  { key: 'period', label: 'Period', type: 'data' },
  { key: 'form', label: 'Form', type: 'data' },
  { key: 'available', label: 'Available', type: 'data' },
  { key: 'quantity', label: 'Quantity', type: 'data' },
  { key: 'notes', label: 'Notes', type: 'data' },
]
