/**
 * Research export: every detailed field of every patient, without names, ID numbers,
 * addresses or phone numbers. Each patient gets a stable code instead of a name, so
 * the same patient keeps the same code in later exports.
 */
import { loadXlsx } from './xlsxLoader'
import { loadRecords, type SavedRecord } from './patients'
import { IDENTIFYING_KEYS } from './roles'

const PREFIX: Record<string, string> = { Woman: 'W', Child: 'C', Geriatric: 'G' }

/** Short stable code from the record id (not reversible to the name). */
async function codeFor(record: SavedRecord): Promise<string> {
  const data = new TextEncoder().encode(`clinic-research:${record.id}`)
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', data))
  const hex = Array.from(hash.slice(0, 4)).map((b) => b.toString(16).padStart(2, '0')).join('')
  return `${PREFIX[record.category ?? ''] ?? 'X'}-${hex.toUpperCase()}`
}

function cell(value: string): string | number {
  const v = value.trim()
  if (v !== '' && /^-?\d+(\.\d+)?$/.test(v)) return Number(v)
  return v
}

function drugNames(raw: string): string {
  try {
    const list = JSON.parse(raw) as { dragName?: string }[]
    return Array.isArray(list) ? list.map((t) => t.dragName ?? '').filter(Boolean).join('; ') : ''
  } catch {
    return ''
  }
}

export async function exportResearchExcel(options: { from?: string; to?: string } = {}): Promise<number> {
  const XLSX = await loadXlsx()
  const from = options.from ? Date.parse(options.from) : -Infinity
  const to = options.to ? Date.parse(options.to) + 86_400_000 : Infinity
  const records = (await loadRecords()).filter(
    (r) => r.category && r.category !== 'treatments' && r.createdAt >= from && r.createdAt < to,
  )
  const workbook = XLSX.utils.book_new()
  const hidden = new Set(IDENTIFYING_KEYS)

  for (const category of ['Woman', 'Child', 'Geriatric']) {
    const rows = records.filter((r) => r.category === category)
    if (rows.length === 0) continue
    // One row per visit: earlier visits of a returning patient, then the current one.
    const visits: { r: SavedRecord; values: Record<string, string>; at: number; n: number; total: number }[] = []
    for (const r of rows.sort((a, b) => a.createdAt - b.createdAt)) {
      const past = r.visits ?? []
      const total = past.length + 1
      past.forEach((v, i) => visits.push({ r, values: v.values, at: v.at, n: i + 1, total }))
      visits.push({ r, values: r.values, at: past.length ? (r.visit?.at ?? r.updatedAt) : r.createdAt, n: total, total })
    }
    const keys = new Set<string>()
    for (const v of visits) for (const k of Object.keys(v.values)) if (!hidden.has(k)) keys.add(k)
    const columns = [...keys].sort()
    const data = []
    for (const v of visits) {
      const row: Record<string, string | number> = {
        Code: await codeFor(v.r),
        'Visit no.': v.n,
        'Visits total': v.total,
        'Visit date': new Date(v.at).toISOString().slice(0, 10),
      }
      for (const k of columns) {
        const val = v.values[k] ?? ''
        row[k] = k === 'treatments' ? drugNames(val) : cell(val)
      }
      data.push(row)
    }
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(data), category)
  }

  if (workbook.SheetNames.length === 0) return 0
  const about = [
    { Item: 'Exported', Value: new Date().toISOString() },
    { Item: 'Patients', Value: records.length },
    { Item: 'Removed fields', Value: IDENTIFYING_KEYS.join(', ') },
    { Item: 'Code', Value: 'Stable per patient (W = woman, C = child, G = geriatric)' },
    { Item: 'Visits', Value: 'One row per visit; a returning patient keeps the same code with Visit no. 1, 2, 3…' },
  ]
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(about), 'About')
  XLSX.writeFile(workbook, `research_export_${new Date().toISOString().slice(0, 10)}.xlsx`)
  return records.length
}
