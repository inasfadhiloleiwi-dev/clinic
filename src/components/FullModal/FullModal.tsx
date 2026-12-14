import { useEffect, type ReactNode } from 'react'
import styles from './FullModal.module.css'
import { Bi } from '../../i18n/bi'
import { attr } from '../../i18n/translate'

type FullModalProps = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  ariaLabel?: string
  showCloseButton?: boolean
  closeOnBackdrop?: boolean
}

export default function FullModal({
  open,
  title,
  onClose,
  children,
  ariaLabel,
  showCloseButton = true,
  closeOnBackdrop = true,
}: FullModalProps) {
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className={styles.backdrop}
      onClick={closeOnBackdrop ? onClose : undefined}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.title}><Bi>{title}</Bi></h2>
          {showCloseButton && (
            <button
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close"
              title={attr("Close")}
            >
              ✕
            </button>
          )}
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  )
}
