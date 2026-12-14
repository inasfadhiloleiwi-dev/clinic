import styles from './ModalConfirmation.module.css'
import { Bi } from '../../i18n/bi'

type ConfirmationProps = {
  open: boolean
  title?: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onCancel: () => void
}

export default function Confirmation({
  open,
  title = 'Confirm',
  message = 'Are you sure?',
  confirmLabel = 'Yes',
  cancelLabel = 'No',
  onConfirm,
  onCancel,
}: ConfirmationProps) {
  if (!open) return null
  return (
    <div className={styles.backdrop} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()} dir="ltr">
        <h3 className={styles.title}><Bi>{title}</Bi></h3>
        <p className={styles.message}><Bi>{message}</Bi></p>
        <div className={styles.actions}>
          <button onClick={onConfirm}>
            ✅ <Bi>{confirmLabel}</Bi>
          </button>
          <button onClick={onCancel}>
            ❌ <Bi>{cancelLabel}</Bi>
          </button>
        </div>
      </div>
    </div>
  )
}


