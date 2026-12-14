import Dexie, { type EntityTable } from 'dexie'

/** IndexedDB only stores the folder handle + label — not medical records */
export interface StorageRootMeta {
  id: 'root'
  handle: FileSystemDirectoryHandle
  /** Optional user note (browser does not expose full disk path) */
  displayLabel?: string
}

class StorageMetaDatabase extends Dexie {
  roots!: EntityTable<StorageRootMeta, 'id'>

  constructor() {
    super('MedicalDataStorageMeta')
    this.version(1).stores({
      roots: 'id',
    })
  }
}

const metaDb = new StorageMetaDatabase()

export async function getSavedDirectoryHandle(): Promise<FileSystemDirectoryHandle | null> {
  const row = await metaDb.roots.get('root')
  return row?.handle ?? null
}

export async function saveDirectoryHandle(
  handle: FileSystemDirectoryHandle,
  displayLabel?: string,
): Promise<void> {
  await metaDb.roots.put({
    id: 'root',
    handle,
    displayLabel,
  })
}

export async function getStorageDisplayLabel(): Promise<string | undefined> {
  const row = await metaDb.roots.get('root')
  return row?.displayLabel
}

export async function setStorageDisplayLabel(label: string): Promise<void> {
  const row = await metaDb.roots.get('root')
  if (!row) return
  await metaDb.roots.put({ ...row, displayLabel: label })
}

export async function clearDirectoryHandle(): Promise<void> {
  await metaDb.roots.delete('root')
}
