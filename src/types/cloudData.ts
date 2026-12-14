import type { SavedRecord } from '../lib/patients'
import type { SavedTreatment } from '../lib/treatments'



export type CloudMedicalData = {
  patients: SavedRecord[]
  treatments: SavedTreatment[]
  updatedAt: number
}
