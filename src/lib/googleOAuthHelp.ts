export function getDriveApiEnableUrl(): string {
  return 'https://console.cloud.google.com/apis/library/drive.googleapis.com'
}

export function formatGoogleOAuthError(raw: string): string {
  const lower = raw.toLowerCase()
  if (lower.includes('access_denied')) {
    return 'تم الإلغاء أو رفض الصلاحية. جرّب مرة أخرى ووافق على Google Drive.'
  }
  if (
    lower.includes('drive api') ||
    lower.includes('has not been used') ||
    lower.includes('forbidden') ||
    lower.includes('403')
  ) {
    return `فعّل Google Drive API في Google Cloud ثم أعد المحاولة:\n${getDriveApiEnableUrl()}`
  }
  return raw || 'Could not connect Google Drive.'
}
