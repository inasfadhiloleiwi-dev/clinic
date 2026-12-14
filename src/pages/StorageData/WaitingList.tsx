import { useMemo, useState } from 'react'
import type { SavedRecord } from '../../lib/patients'

const CAT_AR: Record<string, string> = { Woman: 'امرأة', Child: 'طفل', Geriatric: 'كبير سن' }

type Props = {
  records: SavedRecord[]
  role: 'doctor' | 'secretary'
  onOpen: (id: string) => void
  onSetStatus: (id: string, status: 'waiting' | 'seen') => void
}

function minutesAgo(at: number): string {
  const m = Math.max(0, Math.round((Date.now() - at) / 60000))
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`
}

/**
 * Today's waiting list. The secretary adds a patient (new patients are added when
 * saved); the doctor types the first letters of a name, picks the patient and
 * continues the record, then marks the visit as seen.
 */
export default function WaitingList({ records, role, onOpen, onSetStatus }: Props) {
  const [q, setQ] = useState('')
  const waiting = useMemo(
    () =>
      records
        .filter((r) => r.visit?.status === 'waiting')
        .sort((a, b) => (a.visit?.at ?? 0) - (b.visit?.at ?? 0)),
    [records],
  )
  const matches = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    return records
      .filter((r) => (r.values.name ?? '').toLowerCase().includes(t) || (r.values.contactNumber ?? '').includes(t))
      .slice(0, 8)
  }, [q, records])

  return (
    <div
      style={{
        margin: '0.5rem 0 0.75rem',
        padding: '0.75rem',
        borderRadius: 12,
        background: '#f5f3ff',
        border: '1px solid #ddd6fe',
      }}
    >
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <strong style={{ fontSize: '1.05rem' }}>
          ⏳ Waiting patients · المرضى المنتظرون ({waiting.length})
        </strong>
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={
              role === 'doctor'
                ? 'Type patient name to open · اكتب اسم المريض لفتح ملفه'
                : 'Returning patient? type name · مراجع قديم؟ اكتب الاسم'
            }
            style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 8, border: '1px solid #c4b5fd' }}
          />
          {q.trim() !== '' && matches.length === 0 && (
            <div style={{ position: 'absolute', zIndex: 20, left: 0, right: 0, top: '100%', background: '#fff', border: '1px solid #ddd', borderRadius: 8, padding: '0.5rem 0.75rem' }}>
              No patient with this name · لا يوجد مريض بهذا الاسم — {role === 'doctor' ? '' : 'use Input Patient · استخدم إدخال مريض'}
            </div>
          )}
          {matches.length > 0 && (
            <ul
              style={{
                position: 'absolute', zIndex: 20, left: 0, right: 0, top: '100%', margin: 0, padding: 0,
                listStyle: 'none', background: '#fff', border: '1px solid #ddd', borderRadius: 8,
                boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
              }}
            >
              {matches.map((r) => (
                <li key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0.4rem 0.6rem', borderTop: '1px solid #f1f1f1' }}>
                  <span style={{ flex: 1 }}>
                    <strong>{r.values.name || '—'}</strong>{' '}
                    <small>· {CAT_AR[r.category ?? ''] ?? r.category} · {r.values.contactNumber ?? ''}</small>
                  </span>
                  {role === 'doctor' && (
                    <button type="button" onClick={() => { setQ(''); onOpen(r.id) }} style={btn('#6d28d9')}>
                      Open · فتح
                    </button>
                  )}
                  {r.visit?.status !== 'waiting' ? (
                    <button type="button" onClick={() => { setQ(''); onSetStatus(r.id, 'waiting') }} style={btn('#b45309')}>
                      + Waiting · إلى الانتظار
                    </button>
                  ) : (
                    <small style={{ color: '#b45309', fontWeight: 600 }}>⏳ Already waiting · في الانتظار</small>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {waiting.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.6rem' }}>
          {waiting.map((r, i) => (
            <div
              key={r.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '0.35rem 0.6rem', borderRadius: 999,
                background: '#fff', border: '1px solid #c4b5fd',
              }}
            >
              <span>
                {i + 1}. <strong>{r.values.name || '—'}</strong>{' '}
                <small>({CAT_AR[r.category ?? ''] ?? ''} · {minutesAgo(r.visit?.at ?? Date.now())})</small>
              </span>
              {role === 'doctor' && (
                <button type="button" onClick={() => onOpen(r.id)} style={btn('#6d28d9')}>
                  Open · فتح
                </button>
              )}
              <button type="button" onClick={() => onSetStatus(r.id, 'seen')} style={btn('#0f766e')} title="Mark as seen · تمت المعاينة">
                ✓
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function btn(color: string): React.CSSProperties {
  return {
    background: color, color: '#fff', border: 'none', borderRadius: 999, padding: '0.2rem 0.6rem',
    cursor: 'pointer', fontSize: '0.8rem', whiteSpace: 'nowrap',
  }
}
