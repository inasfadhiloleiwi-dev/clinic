type Handler = (() => void) | null
let handler: Handler = null

export function registerSyncUiHandler(fn: Handler): void {
  handler = fn
}

/** Called after local patient/treatment data is saved — triggers debounced cloud sync. */
export function notifySyncUi(): void {
  handler?.()
}
