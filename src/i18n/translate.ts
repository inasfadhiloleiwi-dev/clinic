/**
 * Bilingual (English + Arabic) labels.
 *
 * Every visible English label in the app is wrapped in <Bi>…</Bi> (see bi.tsx), select options use opt(…),
 * and placeholders/tooltips use attr(…). The English text is never changed, so stored data,
 * option values and Excel exports stay exactly as before. Only what the user sees gets an
 * Arabic translation underneath (or after) the English text.
 *
 * Translations live in ./ar.ts. Text without a translation is shown in English only.
 * The Arabic line can be switched off from Settings (saved in localStorage).
 */
import { AR } from './ar'

const STORAGE_KEY = 'showArabicLabels'

function readShowArabic(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== '0'
  } catch {
    return true
  }
}

export const showArabic = readShowArabic()

export function isArabicEnabled(): boolean {
  return showArabic
}

/** Saves the preference and reloads the page so every label picks it up. */
export function setArabicEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0')
  } catch {
    /* ignore */
  }
  window.location.reload()
}

const LOWER = new Map(Object.entries(AR).map(([k, v]) => [k.toLowerCase(), v]))
const LEADING_SYMBOLS = /^[\p{Extended_Pictographic}️‍\s]+/u
const HAS_ARABIC = /[؀-ۿ]/
const HAS_LATIN = /[A-Za-z]{2,}/

const CATEGORY_AR: Record<string, string> = { Woman: 'المرأة', Child: 'الطفل', Geriatric: 'كبار السن' }

/** Sentences built at run time (counts, categories…). */
const PATTERNS: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^Save New (Woman|Child|Geriatric) Data$/, (m) => `حفظ بيانات ${CATEGORY_AR[m[1]]} جديدة`],
  [/^(Woman|Child|Geriatric) data saved successfully$/, (m) => `تم حفظ بيانات ${CATEGORY_AR[m[1]]} بنجاح`],
  [/^(Woman|Child|Geriatric) data updated successfully$/, (m) => `تم تحديث بيانات ${CATEGORY_AR[m[1]]} بنجاح`],
  [/^Do you want to save new (\w*) ?data\?$/, (m) => `هل تريد حفظ بيانات ${CATEGORY_AR[m[1]] ?? ''} الجديدة؟`],
  [/^Do you want to update existing (\w*) ?data\?$/, (m) => `هل تريد تحديث بيانات ${CATEGORY_AR[m[1]] ?? ''} الموجودة؟`],
  [/^Delete Selected \((\d+)\)$/, (m) => `حذف المحدد (${m[1]})`],
  [/^Delete (\d+) selected row\(s\)$/, (m) => `حذف ${m[1]} من الصفوف المحددة`],
  [/^Successfully deleted (\d+) record\(s\)$/, (m) => `تم حذف ${m[1]} سجل بنجاح`],
  [/^Successfully deleted (\d+) treatment record\(s\)$/, (m) => `تم حذف ${m[1]} من سجلات العلاج بنجاح`],
  [/^Successfully exported (\d+) filtered records to Excel$/, (m) => `تم تصدير ${m[1]} سجل مصفّى إلى Excel بنجاح`],
  [/^Successfully exported (\d+) records from Input Data to Excel$/, (m) => `تم تصدير ${m[1]} سجل إلى Excel بنجاح`],
  [/^Found (\d+) (treatment )?records to import( \((\d+) errors\))?$/, (m) =>
    `تم العثور على ${m[1]} سجل للاستيراد${m[4] ? ` (${m[4]} أخطاء)` : ''}`],
  [/^Successfully imported (\d+) (treatment )?records( \(replaced existing data\))?$/, (m) =>
    `تم استيراد ${m[1]} سجل بنجاح${m[3] ? ' (تم استبدال البيانات الموجودة)' : ''}`],
  [/^Are you sure you want to delete (\d+) selected (treatment )?record\(s\)\? This action cannot be undone\.$/, (m) =>
    `هل أنت متأكد من حذف ${m[1]} من السجلات المحددة؟ لا يمكن التراجع عن هذا الإجراء.`],
  [/^Found (\d+) (treatment )?records to import\. Do you want to add them to existing data\?/, (m) =>
    `تم العثور على ${m[1]} سجل للاستيراد. هل تريد إضافتها إلى البيانات الموجودة؟ (يمكنك أيضاً استخدام زر "استبدال الكل" لاستبدال كل البيانات)`],
  [/^Enter (.+?)\.\.\.$/i, (m) => {
    const inner = lookupCore(m[1])
    return inner ? `أدخل ${inner}...` : ''
  }],
]

function lookupCore(core: string): string | undefined {
  return AR[core] ?? LOWER.get(core.toLowerCase())
}

/** Returns the Arabic translation of an English UI string, or null when there is none. */
export function toArabic(text: string): string | null {
  let s = text.replace(/\s+/g, ' ').trim()
  if (!s || HAS_ARABIC.test(s) || !HAS_LATIN.test(s)) return null
  s = s.replace(LEADING_SYMBOLS, '')

  let num = ''
  const numbered = s.match(/^(\d+\.|[A-Z]\.)\s+(.*)$/)
  if (numbered && !/^[A-Z]\.\s?[a-z]/.test(s)) {
    num = '\u200E' + numbered[1] + '\u200E '
    s = numbered[2]
  }
  let colon = ''
  if (/\s*:$/.test(s)) {
    colon = ':'
    s = s.replace(/\s*:$/, '')
  }

  let ar = lookupCore(s)
  if (!ar) {
    for (const [re, build] of PATTERNS) {
      const m = s.match(re)
      if (m) {
        ar = build(m) || undefined
        break
      }
    }
  }
  return ar ? num + ar + colon : null
}

/** Text of an <option> (must stay a plain string): "Yes — نعم". The option value is not touched. */
export function opt<T>(text: T): T | string {
  if (!showArabic || typeof text !== 'string') return text
  const ar = toArabic(text)
  return ar ? `${text} — ${ar}` : text
}

/** placeholder / title attributes: "Enter age... / أدخل العمر..." */
export function attr<T>(text: T): T | string {
  if (!showArabic || typeof text !== 'string') return text
  const ar = toArabic(text)
  return ar ? `${text} / ${ar}` : text
}
