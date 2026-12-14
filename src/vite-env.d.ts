/// <reference types="vite/client" />

declare module '*.txt?raw' {
  const content: string
  export default content
}

interface ImportMetaEnv {
  readonly VITE_GOOGLE_CLIENT_ID?: string
  readonly VITE_GOOGLE_API_KEY?: string
  readonly VITE_ALLOWED_EMAILS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface FileSystemHandlePermissionDescriptor {
  mode?: 'read' | 'readwrite'
}

interface FileSystemDirectoryHandle {
  queryPermission(descriptor?: FileSystemHandlePermissionDescriptor): Promise<PermissionState>
  requestPermission(descriptor?: FileSystemHandlePermissionDescriptor): Promise<PermissionState>
}

interface Window {
  google?: {
    accounts?: {
      oauth2?: {
        initTokenClient: (config: {
          client_id: string
          scope: string
          error_callback?: (error: { type?: string; message?: string }) => void
          callback: (response: {
            access_token?: string
            expires_in?: number
            error?: string
            error_description?: string
          }) => void
        }) => { requestAccessToken: (cfg?: { prompt?: string; hint?: string }) => void }
      }
    }
  }
  __medicalDataUpdateSW?: () => void
  showDirectoryPicker(options?: {
    id?: string
    mode?: 'read' | 'readwrite'
    startIn?: 'desktop' | 'documents' | 'downloads' | FileSystemHandle
  }): Promise<FileSystemDirectoryHandle>
}
