import styles from './InputDataActions.module.css'
import { Bi } from '../../i18n/bi'
import { attr } from '../../i18n/translate'

type InputDataActionsProps = {
  category: 'Woman' | 'Child' | 'Geriatric'
  onSave: () => void
  onClear: () => void
  onCloseAll?: () => void
  onOverwrite?: () => void
  isEditing?: boolean
  disabled?: boolean
  saveDisabled?: boolean
  updateDisabled?: boolean
  fixed?: boolean
  embedded?: boolean
}

export default function InputDataActions({
  category,
  onSave,
  onClear,
  onCloseAll,
  onOverwrite,
  isEditing = false,
  disabled = false,
  saveDisabled = false,
  updateDisabled = false,
  fixed = false,
  embedded = false,
}: InputDataActionsProps) {
  return (
    <div
      className={`${styles.actionsContainer} ${fixed ? styles.actionsContainerFixed : ''} ${embedded ? styles.actionsContainerEmbedded : ''}`}
    >
      {isEditing && onOverwrite && (
        <button 
          onClick={onOverwrite} 
          className={styles.overwriteButton}
          disabled={disabled || updateDisabled}
        >
          <Bi>🔄 Update</Bi>
        </button>
      )}
      <button 
        onClick={onSave} 
        className={styles.saveButton}
        disabled={disabled || saveDisabled}
      >
        💾 <Bi>{`Save New ${category} Data`}</Bi>
      </button>
      <button 
        onClick={onClear} 
        className={styles.clearButton}
        disabled={disabled}
      >
        <Bi>🗑️ Clear</Bi>
      </button>
      {onCloseAll && (
        <button 
          onClick={onCloseAll} 
          className={styles.closeAllButton}
          disabled={disabled}
          title={attr("Close all sections")}
        >
          <Bi>🔽 Close All</Bi>
        </button>
      )}
    </div>
  )
}
