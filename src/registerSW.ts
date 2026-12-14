type UpdateWindow = Window & { __medicalDataUpdateSW?: () => void }

/** Registers the app's own service worker (public/sw.js) so it can be installed and work offline. */
export function setupServiceWorker(): void {
  if (typeof window === 'undefined') return

  const win = window as UpdateWindow
  win.__medicalDataUpdateSW = () => {
    void navigator.serviceWorker?.getRegistration().then((reg) => reg?.update())
    window.location.reload()
  }

  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
      void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
    })
  }
}
