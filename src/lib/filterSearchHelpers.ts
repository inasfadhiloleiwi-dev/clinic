export type SearchableField = {
  key: string
  label: string
}

export function isFieldFilterActive(
  fields: SearchableField[],
  searchFields: string[],
  query: string,
): boolean {
  return query.trim() !== '' || searchFields.length < fields.length
}

export function buildSearchSuggestions(
  values: string[],
  query: string,
  limit = 8,
): string[] {
  const q = query.trim().toLowerCase()
  if (q.length < 2) return []

  const seen = new Set<string>()
  for (const value of values) {
    const trimmed = value.trim()
    if (!trimmed || trimmed.toLowerCase() === 'empty') continue
    if (trimmed.toLowerCase().includes(q)) {
      seen.add(trimmed)
      if (seen.size >= limit) break
    }
  }
  return [...seen]
}
