import { useState } from 'react'
import type { SavedRecord } from '../../lib/patients'
import { pickFrontValues } from '../../lib/roles'

type Props = { record: SavedRecord }

const humanize = (k: string) =>
  k
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())

const isKey = (k: string) => /diagnos|complaint|symptom|impression|plan|note/i.test(k)

type Drug = { dragName?: string; weight?: string; dose?: string; period?: string }

function drugsOf(values: Record<string, string>): Drug[] {
  try {
    const parsed = JSON.parse(values.treatments ?? '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/** Earlier visits of a returning patient (read-only), newest first. */
export default function VisitHistory({ record }: Props) {
  const [open, setOpen] = useState<number | null>(null)
  const visits = [...(record.visits ?? [])].reverse()
  if (visits.length === 0) return null

  return (
    <div style={{ margin: '0 0 1rem', border: '1px solid #c4b5fd', borderRadius: 12, background: '#f5f3ff', padding: '0.75rem 1rem' }}>
      <div style={{ fontWeight: 700, color: '#4c1d95', marginBottom: '0.5rem' }}>
        🗂️ Previous visits · الزيارات السابقة ({visits.length})
      </div>
      {visits.map((v, i) => {
        const front = pickFrontValues(record.category, v.values)
        const entries = Object.entries(v.values).filter(
          ([k, val]) => k !== 'treatments' && !(k in front) && typeof val === 'string' && val.trim() !== '',
        )
        const main = entries.filter(([k]) => isKey(k))
        const drugs = drugsOf(v.values)
        const expanded = open === i
        return (
          <div key={v.at + '-' + i} style={{ background: '#fff', borderRadius: 8, padding: '0.5rem 0.75rem', marginBottom: '0.5rem' }}>
            <button
              type="button"
              onClick={() => setOpen(expanded ? null : i)}
              style={{ all: 'unset', cursor: 'pointer', display: 'flex', width: '100%', justifyContent: 'space-between', fontWeight: 600 }}
            >
              <span>
                {expanded ? '▾' : '▸'} Visit · زيارة {new Date(v.at).toLocaleDateString('en-GB')}
              </span>
              <span style={{ color: '#6b7280', fontWeight: 400 }}>
                {drugs.length} drug(s) · {entries.length} field(s)
              </span>
            </button>
            {main.map(([k, val]) => (
              <div key={k} style={{ fontSize: '0.9rem', marginTop: 4 }}>
                <b>{humanize(k)}:</b> {val}
              </div>
            ))}
            {drugs.length > 0 && (
              <div style={{ fontSize: '0.9rem', marginTop: 4 }}>
                <b>💊 Treatments · العلاجات:</b>{' '}
                {drugs.map((d) => [d.dragName, d.weight, d.dose, d.period].filter(Boolean).join(' ')).join(' — ')}
              </div>
            )}
            {expanded && (
              <table style={{ width: '100%', marginTop: 6, fontSize: '0.85rem', borderCollapse: 'collapse' }}>
                <tbody>
                  {entries.map(([k, val]) => (
                    <tr key={k} style={{ borderTop: '1px solid #eee' }}>
                      <td style={{ padding: '2px 6px', color: '#4b5563', width: '40%' }}>{humanize(k)}</td>
                      <td style={{ padding: '2px 6px' }}>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )
      })}
    </div>
  )
}
