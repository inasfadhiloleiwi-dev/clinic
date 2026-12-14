/**
 * Remembers which records were deleted (id -> time of deletion), so that a
 * deletion made on one device is not undone when another device syncs.
 * The list is shared through the clinic's Drive folder as DELETED_FILE.
 */
const KEY = 'clinic_deleted_ids'

export type DeletionMap = Record<string, number>

export function loadDeletions(): DeletionMap {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? (JSON.parse(raw) as unknown) : {}
    return parsed && typeof parsed === 'object' ? (parsed as DeletionMap) : {}
  } catch {
    return {}
  }
}

export function saveDeletions(map: DeletionMap): void {
  localStorage.setItem(KEY, JSON.stringify(map))
}

/** Record ids that were present before a save and are missing after it. */
export function recordRemovedIds(before: { id: string }[], after: { id: string }[]): void {
  const kept = new Set(after.map((r) => r.id))
  const removed = before.filter((r) => !kept.has(r.id))
  if (removed.length === 0) return
  const map = loadDeletions()
  const now = Date.now()
  for (const r of removed) map[r.id] = now
  saveDeletions(map)
}

export function mergeDeletions(a: DeletionMap, b: DeletionMap): DeletionMap {
  const out: DeletionMap = { ...a }
  for (const [id, at] of Object.entries(b)) {
    if (typeof at === 'number' && (!(id in out) || at > out[id])) out[id] = at
  }
  return out
}
