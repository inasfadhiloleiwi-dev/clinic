/** Lazy-load xlsx (~500KB+) only when importing/exporting Excel. */
export async function loadXlsx() {
  return import('xlsx')
}
