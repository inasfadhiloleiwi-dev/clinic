import type { ReactNode } from 'react'
import styles from './Table.module.css'
import { Bi } from '../../i18n/bi'
import { attr } from '../../i18n/translate'

export type TableColumn<T> = {
  key: string
  header: string
  render: (row: T, index: number) => ReactNode
  cellClassName?: (row: T, index: number) => string | undefined
}

export type TableSelection = {
  selectedIds: string[]
  onToggleRow: (id: string) => void
  onToggleAll: () => void
  allSelected: boolean
}

type TableProps<T extends { id: string }> = {
  columns: TableColumn<T>[]
  data: T[]
  selection?: TableSelection
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  getRowClassName?: (row: T) => string | undefined
}

export default function Table<T extends { id: string }>({
  columns,
  data,
  selection,
  onEdit,
  onDelete,
  getRowClassName,
}: TableProps<T>) {
  const showActions = Boolean(selection || onEdit || onDelete)

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            {showActions && (
              <th className={styles.actionsHeaderCell}>
                <span><Bi>Actions</Bi></span>
                {selection && (
                  <input
                    type="checkbox"
                    checked={selection.allSelected}
                    onChange={selection.onToggleAll}
                    title={attr("Select/Deselect all rows")}
                  />
                )}
              </th>
            )}
            {columns.map((col) => (
              <th key={col.key}><Bi>{col.header}</Bi></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => {
            const isSelected = selection?.selectedIds.includes(row.id) ?? false
            const rowClass = [styles.row, getRowClassName?.(row), isSelected ? styles.selectedRow : '']
              .filter(Boolean)
              .join(' ')

            return (
              <tr key={row.id} className={rowClass}>
                {showActions && (
                  <td className={styles.actionsCell}>
                    <div className={styles.actionsGroup}>
                      {selection && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => selection.onToggleRow(row.id)}
                          title={attr("Select this row")}
                        />
                      )}
                      {onEdit && (
                        <button
                          type="button"
                          className={styles.iconBtn}
                          onClick={() => onEdit(row.id)}
                          title={attr("Edit")}
                          aria-label="Edit"
                        >
                          <Bi>✏️ Edit</Bi>
                        </button>
                      )}
                      {onDelete && (
                        <button
                          type="button"
                          className={styles.iconBtn}
                          onClick={() => onDelete(row.id)}
                          title={attr("Delete")}
                          aria-label="Delete"
                        >
                          <Bi>🗑️ Delete</Bi>
                        </button>
                      )}
                    </div>
                  </td>
                )}
                {columns.map((col) => (
                  <td key={`${row.id}-${col.key}`} className={col.cellClassName?.(row, index)}>
                    {col.render(row, index)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
