import { useEffect, useMemo, useState } from 'react'
import { DATA_PULLED_EVENT } from '../../services/dataSyncCoordinator'
import styles from './StorageData.module.css'
import Confirmation from '../../components/ModalConfirmation/ModalConfirmation'
import ModalNotification from '../../components/modalNotification/ModalNotification'
import {
  loadRecords,
  deleteRecord,
  updateRecord,
  type SavedRecord,
  type PatientCategory,
  setVisitStatus,
} from '../../lib/patients'
import InputData from '../InputData/InputData'
import FullModal from '../../components/FullModal/FullModal'
import PageHeaderNavigation from '../../components/navigationpage/HeaderNavigation'
import FilterSearch from '../../components/Filter_Search/FilterSearch'
import { buildSearchSuggestions, isFieldFilterActive } from '../../lib/filterSearchHelpers'
import Table, { type TableColumn } from '../../components/table/Table'
import tableStyles from '../../components/table/Table.module.css'
import { saveAs } from 'file-saver'
import { loadXlsx } from '../../lib/xlsxLoader'
import Spinner from '../../components/Spinner/Spinner'
import WaitingList from './WaitingList'
import { currentRole } from '../../lib/roles'
import { exportResearchExcel } from '../../lib/researchExport'

type StorageDataProps = {
  onSaveInput?: (
    values: Record<string, string>,
    idOrCategory?: string,
    category?: 'Child' | 'Woman' | 'Geriatric' | 'treatments',
  ) => void | Promise<void>
}

export default function StorageData({ onSaveInput }: StorageDataProps) {
  const [records, setRecords] = useState<SavedRecord[]>([])
  const [query, setQuery] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [confirmEditId, setConfirmEditId] = useState<string | null>(null)
  const [searchFields, setSearchFields] = useState<string[]>(() => ALL_SEARCHABLE_FIELDS.map(f => f.key))
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'warning'; message: string } | null>(null)
  const [showImportConfirm, setShowImportConfirm] = useState(false)
  const [importData, setImportData] = useState<SavedRecord[]>([])
  const [showInputModal, setShowInputModal] = useState(false)
  const [modalEditingId, setModalEditingId] = useState<string | undefined>(undefined)
  const [modalEditValues, setModalEditValues] = useState<Record<string, string> | undefined>(
    undefined,
  )
  const [modalEditCategory, setModalEditCategory] = useState<
    'Child' | 'Woman' | 'Geriatric' | undefined
  >(undefined)
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false)

  // silent: background refresh after a sync; keeps open forms and selections.
  const refresh = async (silent = false) => {
    try {
      if (!silent) setLoading(true)
      const data = await loadRecords()
      // Filter out treatment records - they are now stored separately
      const nonTreatmentRecords = data.filter(record => record.category !== 'treatments')
      setRecords(nonTreatmentRecords)
      if (!silent) setSelectedRows([])
    } catch (error) {
      console.error('Error loading records:', error)
      setNotification({ type: 'error', message: 'Failed to load data' })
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return records
    return records.filter((r, index) => {
      const { fullName, age } = getDisplayValues(r)
      const searchableText = searchFields.map(fieldKey => {
        switch (fieldKey) {
          case 'number':
            return String(index + 1)
          case 'creationTime':
            return fmtTime(r.createdAt)
          case 'creationDate':
            return fmtDate(r.createdAt)
          case 'lastUpdateTime':
            return fmtTime(r.updatedAt)
          case 'lastUpdateDate':
            return fmtDate(r.updatedAt)
          case 'category':
            return r.category || ''
          case 'fullName':
            return fullName
          case 'age':
            return age
          default:
            return ''
        }
      }).join(' ').toLowerCase()
      
      return searchableText.includes(q)
    })
  }, [records, query, searchFields])

  const fmtDate = (ms: number) => new Date(ms).toLocaleDateString()
  const fmtTime = (ms: number) => new Date(ms).toLocaleTimeString()

  const searchSuggestions = useMemo(() => {
    const values: string[] = []
    records.forEach((r, index) => {
      const { fullName, age } = getDisplayValues(r)
      values.push(
        String(index + 1),
        fmtTime(r.createdAt),
        fmtDate(r.createdAt),
        fmtTime(r.updatedAt),
        fmtDate(r.updatedAt),
        r.category || '',
        fullName,
        age,
      )
    })
    return buildSearchSuggestions(values, query)
  }, [records, query])

  const handleDelete = (id: string) => {
    setConfirmDeleteId(id)
  }

  const confirmDelete = async () => {
    if (confirmDeleteId) {
      try {
        await deleteRecord(confirmDeleteId)
        setConfirmDeleteId(null)
        setNotification({ type: 'success', message: 'Record deleted successfully' })
        await refresh()
      } catch (error) {
        console.error('Error deleting record:', error)
        setNotification({ type: 'error', message: 'Failed to delete record' })
      }
    }
  }

  const handleCloseInputModal = () => {
    setShowInputModal(false)
    setModalEditingId(undefined)
    setModalEditValues(undefined)
    setModalEditCategory(undefined)
  }

  const handleOpenInputModal = () => {
    setModalEditingId(undefined)
    setModalEditValues(undefined)
    setModalEditCategory(undefined)
    setShowInputModal(true)
  }

  const confirmEdit = () => {
    if (!confirmEditId) return
    const record = records.find((r) => r.id === confirmEditId)
    if (record && record.category && record.category !== 'treatments') {
      setModalEditingId(record.id)
      setModalEditValues(record.values)
      setModalEditCategory(record.category as 'Child' | 'Woman' | 'Geriatric')
      setShowInputModal(true)
      setNotification({ type: 'success', message: 'Edit mode activated' })
    }
    setConfirmEditId(null)
  }

  const isDoctorRole = currentRole() === 'doctor'

  const openRecord = (id: string) => {
    const record = records.find((r) => r.id === id)
    if (record && record.category && record.category !== 'treatments') {
      setModalEditingId(record.id)
      setModalEditValues(record.values)
      setModalEditCategory(record.category as 'Child' | 'Woman' | 'Geriatric')
      setShowInputModal(true)
    }
  }

  const handleVisitStatus = async (id: string, status: 'waiting' | 'seen') => {
    try {
      await setVisitStatus(id, status)
      await refresh(true)
    } catch (e) {
      console.error(e)
      setNotification({ type: 'error', message: 'Failed to update the waiting list' })
    }
  }

  const handleResearchExport = async () => {
    try {
      const n = await exportResearchExcel()
      setNotification(
        n > 0
          ? { type: 'success', message: `Research file exported (${n} patients, no names)` }
          : { type: 'warning', message: 'No data to export' },
      )
    } catch (e) {
      console.error(e)
      setNotification({ type: 'error', message: 'Research export failed' })
    }
  }

  const handleSelectRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id],
    )
  }

  const handleSelectAll = () => {
    if (selectedRows.length === filtered.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filtered.map((r) => r.id))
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
    const count = selectedRows.length
    try {
      for (const id of selectedRows) {
        await deleteRecord(id)
      }
      setConfirmBulkDelete(false)
      setSelectedRows([])
      setNotification({
        type: 'success',
        message: `Successfully deleted ${count} record(s)`,
      })
      await refresh()
    } catch (error) {
      console.error('Error deleting selected records:', error)
      setNotification({ type: 'error', message: 'Failed to delete selected records' })
    }
  }

  const handleExportFilteredExcel = async () => {
    try {
      const XLSX = await loadXlsx()
      // تصدير البيانات المعروضة فقط (المفلترة)
      console.log('Exporting filtered data to Excel...')
      
      if (filtered.length === 0) {
        setNotification({ type: 'warning', message: 'No filtered data to export' })
        return
      }

      // تحضير البيانات للتصدير
      const exportData = filtered.map((record, index) => {
        const { fullName, age } = getDisplayValues(record)
        const row: any = {
          'No.': index + 1,
          'Creation Time': new Date(record.createdAt).toLocaleTimeString(),
          'Creation Date': new Date(record.createdAt).toLocaleDateString(),
          'Last Update Time': new Date(record.updatedAt).toLocaleTimeString(),
          'Last Update Date': new Date(record.updatedAt).toLocaleDateString(),
          'Category': record.category || 'Unknown',
          'Full Name': fullName || 'Empty',
          'Age': age || 'Empty'
        }

        return row
      })

      // إنشاء ورقة عمل Excel
      const worksheet = XLSX.utils.json_to_sheet(exportData)
      
      // إنشاء مصنف Excel
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Filtered Data')

      // تحويل إلى ملف ثنائي
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })

      // تحميل الملف
      const fileName = `filtered_data_export_${new Date().toISOString().split('T')[0]}.xlsx`
      saveAs(blob, fileName)

      setNotification({ 
        type: 'success', 
        message: `Successfully exported ${filtered.length} filtered records to Excel` 
      })
    } catch (error) {
      console.error('Error exporting filtered data to Excel:', error)
      setNotification({ type: 'error', message: 'Failed to export filtered data to Excel' })
    }
  }

  const handleExportExcel = async () => {
    try {
      const XLSX = await loadXlsx()
      // تصدير جميع البيانات من Input Data
      console.log('Exporting all Input Data to Excel...')
      
      // تحميل جميع البيانات من localStorage
      const allRecords = await loadRecords()
      
      // تصفية البيانات لاستبعاد treatments (لأنها في صفحة منفصلة)
      const inputDataRecords = allRecords.filter(record => record.category !== 'treatments')
      
      if (inputDataRecords.length === 0) {
        setNotification({ type: 'warning', message: 'No Input Data to export' })
        return
      }

      // تحضير البيانات للتصدير مع جميع الحقول
      const exportData = inputDataRecords.map((record, index) => {
        const { fullName, age } = getDisplayValues(record)
        
        // إنشاء صف أساسي مع البيانات الأساسية
        const row: any = {
          'No.': index + 1,
          'Creation Time': new Date(record.createdAt).toLocaleTimeString(),
          'Creation Date': new Date(record.createdAt).toLocaleDateString(),
          'Last Update Time': new Date(record.updatedAt).toLocaleTimeString(),
          'Last Update Date': new Date(record.updatedAt).toLocaleDateString(),
          'Category': record.category || 'Unknown',
          'Full Name': fullName || 'Empty',
          'Age': age || 'Empty'
        }

        // إضافة جميع الحقول الأخرى من record.values
        Object.entries(record.values).forEach(([key, value]) => {
          // تجنب تكرار الحقول الأساسية
          if (!['name', 'age', 'childAge', 'fullName'].includes(key)) {
            row[key] = value || 'Empty'
          }
        })

        return row
      })

      // إنشاء ورقة عمل Excel
      const worksheet = XLSX.utils.json_to_sheet(exportData)
      
      // إنشاء مصنف Excel
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Input Data Export')

      // تحويل إلى ملف ثنائي
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })

      // تحميل الملف
      const fileName = `input_data_export_${new Date().toISOString().split('T')[0]}.xlsx`
      saveAs(blob, fileName)

      setNotification({ 
        type: 'success', 
        message: `Successfully exported ${inputDataRecords.length} records from Input Data to Excel` 
      })
    } catch (error) {
      console.error('Error exporting to Excel:', error)
      setNotification({ type: 'error', message: 'Failed to export to Excel' })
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
          const importedRecords: SavedRecord[] = []
          let successCount = 0
          let errorCount = 0

          for (const row of jsonData) {
            try {
              const rowData = row as any
              const values: Record<string, string> = {}
              
              // تحديد الفئة من البيانات المستوردة
              const category = rowData['Category'] || rowData['category'] || 'Child'
              
              // استخراج البيانات الأساسية
              const fullName = rowData['Full Name'] || rowData['fullName'] || ''
              const age = rowData['Age'] || rowData['age'] || ''
              
              // تعيين القيم الأساسية بناءً على الفئة
              switch (category) {
                case 'Woman':
                  values['name'] = fullName === 'Empty' ? '' : String(fullName)
                  values['age'] = age === 'Empty' ? '' : String(age)
                  break
                case 'Child':
                  values['name'] = fullName === 'Empty' ? '' : String(fullName)
                  values['childAge'] = age === 'Empty' ? '' : String(age)
                  break
                case 'Geriatric':
                  values['name'] = fullName === 'Empty' ? '' : String(fullName)
                  values['age'] = age === 'Empty' ? '' : String(age)
                  break
                default:
                  values['name'] = fullName === 'Empty' ? '' : String(fullName)
                  values['age'] = age === 'Empty' ? '' : String(age)
              }

              // استيراد جميع الحقول الأخرى من Excel
              Object.entries(rowData).forEach(([key, value]) => {
                // تجاهل الحقول الأساسية التي تم معالجتها أعلاه
                if (!['No.', 'Creation Time', 'Creation Date', 'Last Update Time', 'Last Update Date', 'Category', 'Full Name', 'Age'].includes(key)) {
                  // تحويل القيمة إلى نص وتجاهل القيم الفارغة
                  const stringValue = value === 'Empty' ? '' : String(value || '')
                  if (stringValue !== '') {
                    values[key] = stringValue
                  }
                }
              })

              // إنشاء سجل جديد
              const now = Date.now()
              const record: SavedRecord = {
                id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
                createdAt: now,
                updatedAt: now,
                values,
                category: category as 'Child' | 'Woman' | 'Geriatric'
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
              message: `Found ${successCount} records to import${errorCount > 0 ? ` (${errorCount} errors)` : ''}` 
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

      let updatedRecords: SavedRecord[]
      
      if (replaceExisting) {
        updatedRecords = importData
      } else {
        const existingRecords = await loadRecords()
        updatedRecords = [...importData, ...existingRecords]
      }

      localStorage.setItem('Medical_Data.records', JSON.stringify(updatedRecords))
      await refresh()
      setShowImportConfirm(false)
      setImportData([])
      
      setNotification({ 
        type: 'success', 
        message: `Successfully imported ${importData.length} records${replaceExisting ? ' (replaced existing data)' : ''}` 
      })
    } catch (error) {
      console.error('Error confirming import:', error)
      setNotification({ type: 'error', message: 'Failed to import data' })
    }
  }

  const handleModalSave = async (
    values: Record<string, string>,
    idOrCategory?: string,
    category?: 'Child' | 'Woman' | 'Geriatric' | 'treatments',
  ) => {
    if (!onSaveInput) return
    try {
      await onSaveInput(values, idOrCategory, category)
      await refresh()
      handleCloseInputModal()
      setNotification({ type: 'success', message: 'Patient data saved successfully' })
    } catch (error) {
      console.error('Error saving patient:', error)
      setNotification({ type: 'error', message: 'Failed to save patient data' })
    }
  }

  const handleModalOverwrite = async (
    values: Record<string, string>,
    category?: 'Child' | 'Woman' | 'Geriatric',
  ) => {
    if (!modalEditingId) return
    try {
      await updateRecord(modalEditingId, values, category as PatientCategory | undefined)
      await refresh()
      handleCloseInputModal()
      setNotification({ type: 'success', message: 'Patient record updated successfully' })
    } catch (error) {
      console.error('Error updating patient:', error)
      setNotification({ type: 'error', message: 'Failed to update patient record' })
    }
  }



  if (loading) {
    return (
      <div className={styles.wrapper} dir="ltr">
        <Spinner centered message="Loading data…" />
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
            placeholder="Search data..."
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
        onImportExcel={isDoctorRole ? handleImportExcel : undefined}
        onExportExcel={isDoctorRole ? handleExportExcel : undefined}
        onExportFiltered={isDoctorRole ? handleExportFilteredExcel : undefined}
        extraActions={
          isDoctorRole ? (
            <button
              type="button"
              onClick={() => void handleResearchExport()}
              title="Export all detailed data without names, for research · تصدير بحثي بدون أسماء"
              style={{
                padding: '0.45rem 0.8rem', borderRadius: 10, border: '1px solid #6d28d9',
                background: '#fff', color: '#6d28d9', fontWeight: 700, cursor: 'pointer',
              }}
            >
              🔬 Research export · تصدير بحثي
            </button>
          ) : undefined
        }
        showReplaceAll={importData.length > 0}
        onReplaceAll={() => confirmImport(true)}
        selectionActions={
          isDoctorRole
            ? {
                selectedCount: selectedRows.length,
                onClearSelection: () => setSelectedRows([]),
                onDeleteSelected: handleBulkDelete,
              }
            : undefined
        }
        primaryAction={{
          label: 'Input Patient',
          onClick: handleOpenInputModal,
          title: 'Input new patient',
        }}
      />
      <WaitingList
        records={records}
        role={isDoctorRole ? 'doctor' : 'secretary'}
        onOpen={openRecord}
        onSetStatus={(id, status) => void handleVisitStatus(id, status)}
      />
      <Table
        data={filtered}
        columns={getStorageDataColumns(fmtTime, fmtDate)}
        selection={{
          selectedIds: selectedRows,
          onToggleRow: handleSelectRow,
          onToggleAll: handleSelectAll,
          allSelected: selectedRows.length === filtered.length && filtered.length > 0,
        }}
        onEdit={(id) => setConfirmEditId(id)}
        onDelete={isDoctorRole ? handleDelete : undefined}
      />

      <Confirmation
        open={!!confirmDeleteId}
        title="Confirm Delete"
        message="Do you want to delete this record?"
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />

      <Confirmation
        open={!!confirmEditId}
        title="Confirm Edit"
        message="Do you want to edit this record?"
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={confirmEdit}
        onCancel={() => setConfirmEditId(null)}
      />

      <Confirmation
        open={confirmBulkDelete}
        title="Confirm Bulk Delete"
        message={`Are you sure you want to delete ${selectedRows.length} selected record(s)? This action cannot be undone.`}
        confirmLabel="Delete All"
        cancelLabel="Cancel"
        onConfirm={confirmBulkDeleteAction}
        onCancel={() => setConfirmBulkDelete(false)}
      />

      <Confirmation
        open={showImportConfirm}
        title="Confirm Import"
        message={`Found ${importData.length} records to import. Do you want to add them to existing data? (You can also use the "Replace All" button to replace all existing data)`}
        confirmLabel="Add to Existing"
        cancelLabel="Cancel"
        onConfirm={() => confirmImport(false)}
        onCancel={() => {
          setShowImportConfirm(false)
          setImportData([])
        }}
      />

       <ModalNotification
         isOpen={!!notification}
         type={notification?.type || 'success'}
         message={notification?.message || ''}
         onClose={() => setNotification(null)}
       />

      <FullModal
        open={showInputModal}
        title={modalEditingId ? 'Edit Patient' : 'Input Patient'}
        onClose={handleCloseInputModal}
      >
        <InputData
          editingId={modalEditingId}
          initialValues={modalEditValues}
          initialCategory={modalEditCategory}
          onSave={handleModalSave}
          onOverwrite={handleModalOverwrite}
          inModal
        />
      </FullModal>
     </div>
   )
 }



// All searchable fields including metadata
const ALL_SEARCHABLE_FIELDS: { key: string; label: string; type: 'metadata' | 'data' }[] = [
  { key: 'number', label: 'No.', type: 'metadata' },
  { key: 'creationTime', label: 'Creation Time', type: 'metadata' },
  { key: 'creationDate', label: 'Creation Date', type: 'metadata' },
  { key: 'lastUpdateTime', label: 'Last Update Time', type: 'metadata' },
  { key: 'lastUpdateDate', label: 'Last Update Date', type: 'metadata' },
  { key: 'category', label: 'Category', type: 'metadata' },
  { key: 'fullName', label: 'Full Name', type: 'data' },
  { key: 'age', label: 'Age', type: 'data' },
]

function getStorageDataColumns(
  fmtTime: (ms: number) => string,
  fmtDate: (ms: number) => string,
): TableColumn<SavedRecord>[] {
  return [
    {
      key: 'number',
      header: 'No.',
      render: (_, index) => index + 1,
      cellClassName: () => tableStyles.numberCell,
    },
    {
      key: 'creationTime',
      header: 'Creation Time',
      render: (r) => fmtTime(r.createdAt),
    },
    {
      key: 'creationDate',
      header: 'Creation Date',
      render: (r) => fmtDate(r.createdAt),
    },
    {
      key: 'lastUpdateTime',
      header: 'Last Update Time',
      render: (r) => fmtTime(r.updatedAt),
    },
    {
      key: 'lastUpdateDate',
      header: 'Last Update Date',
      render: (r) => fmtDate(r.updatedAt),
    },
    {
      key: 'category',
      header: 'Category',
      render: (r) => r.category || '-',
      cellClassName: () => tableStyles.categoryCell,
    },
    {
      key: 'fullName',
      header: 'Full Name',
      render: (r) => {
        const { fullName } = getDisplayValues(r)
        return fullName || 'Empty'
      },
      cellClassName: (r) => {
        const { fullName } = getDisplayValues(r)
        return !fullName || fullName.trim() === '' ? tableStyles.emptyCell : undefined
      },
    },
    {
      key: 'age',
      header: 'Age',
      render: (r) => {
        const { age } = getDisplayValues(r)
        return age || 'Empty'
      },
      cellClassName: (r) => {
        const { age } = getDisplayValues(r)
        return !age || age.trim() === '' ? tableStyles.emptyCell : undefined
      },
    },
  ]
}

// Helper function to get display values from record
const getDisplayValues = (record: SavedRecord) => {
  let fullName = ''
  let age = ''

  // Map name and age based on category
  switch (record.category) {
    case 'Woman':
      fullName = record.values['name'] || ''
      age = record.values['age'] || ''
      break
    case 'Child':
      fullName = record.values['name'] || ''
      age = record.values['childAge'] || ''
      break
    case 'Geriatric':
      fullName = record.values['name'] || ''
      age = record.values['age'] || ''
      break
    default:
      fullName = record.values['name'] || record.values['fullName'] || ''
      age = record.values['age'] || record.values['childAge'] || ''
  }

  return { fullName, age }
}


