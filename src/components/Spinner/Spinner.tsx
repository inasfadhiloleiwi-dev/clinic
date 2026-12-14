import styles from './Spinner.module.css'
import { Bi } from '../../i18n/bi'

export type SpinnerSize = 'sm' | 'md' | 'lg'
export type SpinnerVariant = 'brand' | 'light'

export type SpinnerProps = {
  fullScreen?: boolean
  centered?: boolean
  inline?: boolean
  message?: string
  size?: SpinnerSize
  variant?: SpinnerVariant
  className?: string
  /** Accessible label when no visible message */
  label?: string
}

const sizeClass: Record<SpinnerSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
}

export default function Spinner({
  fullScreen = false,
  centered = false,
  inline = false,
  message,
  size = 'md',
  variant = 'brand',
  className,
  label = 'Loading',
}: SpinnerProps) {
  const spinnerRing = (
    <div
      className={[
        styles.spinner,
        sizeClass[size],
        variant === 'light' ? styles.variantLight : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    />
  )

  const spinnerContent = (
    <div
      className={[
        styles.spinnerWrapper,
        inline ? styles.inline : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-live="polite"
      aria-label={message ?? label}
    >
      <Bi>{spinnerRing}</Bi>
      {message ? <p className={styles.message}><Bi>{message}</Bi></p> : null}
    </div>
  )

  if (fullScreen) {
    return <div className={styles.fullScreenOverlay}><Bi>{spinnerContent}</Bi></div>
  }

  if (centered) {
    return <div className={styles.centered}><Bi>{spinnerContent}</Bi></div>
  }

  return spinnerContent
}
