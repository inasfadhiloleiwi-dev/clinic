import type React from 'react'
import type { ReactNode } from 'react'
import styles from './HeaderNavigation.module.css'
import { Bi } from '../../i18n/bi'
import { attr } from '../../i18n/translate'

type SelectionActions = {
  selectedCount: number
  onClearSelection: () => void
  onDeleteSelected: () => void
}

type PrimaryAction = {
  label: string
  onClick: () => void
  title?: string
}

type PageHeaderNavigationProps = {
  filterSearch: ReactNode
  onImportExcel?: () => void
  onExportExcel?: () => void
  extraActions?: React.ReactNode
  onExportFiltered?: () => void
  exportFilteredLabel?: string
  showReplaceAll?: boolean
  onReplaceAll?: () => void
  selectionActions?: SelectionActions
  primaryAction: PrimaryAction
}

export default function PageHeaderNavigation({
  filterSearch,
  onImportExcel,
  onExportExcel,
  onExportFiltered,
  extraActions,
  exportFilteredLabel = '📋 Export Filtered Data',
  showReplaceAll = false,
  onReplaceAll,
  selectionActions,
  primaryAction,
}: PageHeaderNavigationProps) {
  return (
    <div className={styles.toolbar} dir="ltr">
      <div className={styles.filterSearchSlot}><Bi>{filterSearch}</Bi></div>

      {onImportExcel && (
        <button
          type="button"
          className={styles.excelBtn}
          onClick={onImportExcel}
          title={attr("Import from Excel")}
        >
          <Bi>📥 Import Excel</Bi>
        </button>
      )}

      {onExportExcel && (
        <button
          type="button"
          className={styles.excelBtn}
          onClick={onExportExcel}
          title={attr("Export to Excel")}
        >
          <Bi>📤 Export Excel</Bi>
        </button>
      )}

      {extraActions}

      {onExportFiltered && (
        <button
          type="button"
          className={styles.excelBtn}
          onClick={onExportFiltered}
          title={attr("Export filtered data to Excel")}
        >
          <Bi>{exportFilteredLabel}</Bi>
        </button>
      )}

      {showReplaceAll && onReplaceAll && (
        <button
          type="button"
          className={styles.excelBtn}
          onClick={onReplaceAll}
          title={attr("Replace all data with imported data")}
        >
          <Bi>🔄 Replace All</Bi>
        </button>
      )}

      {selectionActions && (
        <>
          <button
            type="button"
            className={styles.selectBtn}
            onClick={selectionActions.onClearSelection}
            disabled={selectionActions.selectedCount === 0}
            title={attr("Clear selection")}
          >
            <Bi>❌ Clear Selection</Bi>
          </button>

          <button
            type="button"
            className={`${styles.selectBtn} ${styles.deleteBtn}`}
            onClick={selectionActions.onDeleteSelected}
            disabled={selectionActions.selectedCount === 0}
            title={attr(`Delete ${selectionActions.selectedCount} selected row(s)`)}
          >
            🗑️ <Bi>{`Delete Selected (${selectionActions.selectedCount})`}</Bi>
          </button>
        </>
      )}

      <button
        type="button"
        className={styles.primaryBtn}
        onClick={primaryAction.onClick}
        title={primaryAction.title}
      >
        📝 <Bi>{primaryAction.label}</Bi>
      </button>
    </div>
  )
}
