/** English label with its Arabic translation underneath. Logic and dictionary: ./translate.ts and ./ar.ts */
import type { ReactNode } from 'react'
import { showArabic, toArabic } from './translate'

/** Wraps a visible label: English on the first line, Arabic below it. */
export function Bi({ children }: { children?: ReactNode }) {
  if (!showArabic || (typeof children !== 'string' && typeof children !== 'number')) {
    return <>{children}</>
  }
  const ar = toArabic(String(children))
  if (!ar) return <>{children}</>
  return (
    <span className="bi">
      <span className="bi-en">{children}</span>
      <span className="bi-ar" lang="ar" dir="rtl">
        {ar}
      </span>
    </span>
  )
}

