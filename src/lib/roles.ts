/**
 * What each role may see. The secretary works only with the "front desk" part of a
 * patient record; the rest is kept in the doctor's private Drive files and never
 * reaches the secretary's account.
 */
import { getAuthSession, type UserRole } from './auth'

export type PatientCategoryName = 'Woman' | 'Child' | 'Geriatric'

/** Section components the secretary can open, per category. */
export const SECRETARY_SECTIONS: Record<PatientCategoryName, string[]> = {
  Woman: ['BasicInformation', 'PhysicalMeasurements', 'MaritalStatus'],
  Child: ['GeneralInformation'],
  Geriatric: ['BasicInformation', 'PhysicalMeasurements'],
}

const PHYSICAL = ['height', 'weight', 'bmi', 'bloodPressureSystolic', 'bloodPressureDiastolic']

/** Record fields that belong to those sections (shared with the secretary). */
export const FRONT_KEYS: Record<PatientCategoryName, string[]> = {
  Woman: [
    'idNumber', 'date', 'address', 'contactNumber', 'name', 'age', 'occupational',
    'socioeconomicState', 'familyIncome', ...PHYSICAL, 'maritalStatus',
  ],
  Child: [
    'idNumber', 'name', 'date', 'address', 'contactNumber', 'childAge', 'gender', ...PHYSICAL,
    'motherOccupation', 'fatherOccupation', 'socioeconomicState', 'familyIncome', 'isOrphaned',
    'livesWithGrandparents', 'childSequenceInFamily', 'numberOfSiblings',
  ],
  Geriatric: [
    'idNumber', 'date', 'name', 'age', 'gender', 'maritalStatus', 'address', 'contactNumber',
    'educationLevel', 'occupationBeforeRetirement', 'livingArrangement', 'sourceOfIncome',
    'otherSourceOfIncome', 'socioeconomicState', 'numberOfChildren', ...PHYSICAL, 'pulse',
    'respiratoryRate', 'temperature',
  ],
}

/** Fields that identify a person; left out of research exports. */
export const IDENTIFYING_KEYS = [
  'name', 'idNumber', 'address', 'contactNumber',
  'husband_name', 'husband_idNumber', 'husband_address', 'husband_contactNumber',
]

export function currentRole(): UserRole {
  return getAuthSession()?.role ?? 'doctor'
}

export function isDoctor(): boolean {
  return currentRole() === 'doctor'
}

/** True when the signed-in role may see this section of a patient form. */
export function canSeeSection(category: PatientCategoryName, component: string): boolean {
  const role = currentRole()
  if (role === 'doctor') return true
  if (role === 'secretary') return SECRETARY_SECTIONS[category].includes(component)
  return false
}

export function pickFrontValues(
  category: string | undefined,
  values: Record<string, string>,
): Record<string, string> {
  const keys = FRONT_KEYS[(category ?? '') as PatientCategoryName]
  if (!keys) return {}
  const out: Record<string, string> = {}
  for (const k of keys) if (k in values) out[k] = values[k]
  return out
}

/** Pages each role may open (keys of the app's navigation). */
export function allowedPages(): string[] {
  const role = currentRole()
  if (role === 'secretary') return ['home', 'storage', 'input', 'settings', 'profile']
  if (role === 'pharmacy') return ['treatmentsMain', 'settings', 'profile']
  return ['home', 'input', 'storage', 'treatmentsMain', 'prescription', 'settings', 'profile']
}
