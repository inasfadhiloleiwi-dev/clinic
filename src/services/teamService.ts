/**
 * Clinic team: the doctor owns every file. Inside her Drive folder
 * "Medical Data Management/Team" the app keeps:
 *   team_members.json  who may use the clinic (shared read-only with members)
 *   team_front.json    front-desk part of patient records (shared with the secretary)
 *   team_drugs.json    pharmacy drug list (shared with the pharmacy)
 * The secretary and the pharmacy sign in with their own Gmail and open these
 * files once through the Google Picker; nothing is stored in their own Drive.
 */
import {
  createJsonFileIn,
  ensureDriveSubfolder,
  findFileIdInFolder,
  listFilePermissions,
  readJsonById,
  readJsonFromDrive,
  removeFilePermission,
  shareFileWithUser,
} from './googleDriveService'
import { TREATMENTS_FILE } from './storageConstants'

export const TEAM_FOLDER_NAME = 'Team'
export const TEAM_MEMBERS_FILE = 'team_members.json'
export const TEAM_FRONT_FILE = 'team_front.json'
export const TEAM_DRUGS_FILE = 'team_drugs.json'

export type MemberRole = 'secretary' | 'pharmacy'
export type TeamMember = { email: string; role: MemberRole; addedAt: number }
export type TeamMembersFile = { doctorEmail: string; members: TeamMember[] }

export type TeamFiles = { members: string; front?: string; drugs?: string }

const DOCTOR_TEAM_KEY = 'clinic_team_files_doctor'
const MEMBER_LINK_KEY = 'clinic_team_link'

export type MemberLink = TeamFiles & { email: string; role: MemberRole }

/* ---------------- doctor side ---------------- */

export function getCachedDoctorTeam(): Required<TeamFiles> | null {
  try {
    const raw = localStorage.getItem(DOCTOR_TEAM_KEY)
    return raw ? (JSON.parse(raw) as Required<TeamFiles>) : null
  } catch {
    return null
  }
}

/** Finds the team files in the doctor's Drive, creating them the first time. */
export async function ensureDoctorTeam(doctorEmail: string): Promise<Required<TeamFiles>> {
  const folderId = await ensureDriveSubfolder(TEAM_FOLDER_NAME)
  const find = (name: string) => findFileIdInFolder(folderId, name)

  let members = await find(TEAM_MEMBERS_FILE)
  if (!members) {
    const initial: TeamMembersFile = { doctorEmail, members: [] }
    members = await createJsonFileIn(folderId, TEAM_MEMBERS_FILE, initial)
  }
  let front = await find(TEAM_FRONT_FILE)
  if (!front) front = await createJsonFileIn(folderId, TEAM_FRONT_FILE, [])
  let drugs = await find(TEAM_DRUGS_FILE)
  if (!drugs) {
    // Start the shared drug list from the doctor's existing treatments list.
    const existing = (await readJsonFromDrive<unknown[]>(TREATMENTS_FILE)) ?? []
    drugs = await createJsonFileIn(folderId, TEAM_DRUGS_FILE, Array.isArray(existing) ? existing : [])
  }
  const files = { members, front, drugs }
  localStorage.setItem(DOCTOR_TEAM_KEY, JSON.stringify(files))
  return files
}

/** Team files of the doctor if the team was already set up (no files are created). */
let lastMissAt = 0

export async function findDoctorTeam(): Promise<Required<TeamFiles> | null> {
  const cached = getCachedDoctorTeam()
  if (cached) return cached
  // No team yet: look again at most every 5 minutes.
  if (Date.now() - lastMissAt < 5 * 60_000) return null
  const folderId = await ensureDriveSubfolder(TEAM_FOLDER_NAME)
  const [members, front, drugs] = await Promise.all([
    findFileIdInFolder(folderId, TEAM_MEMBERS_FILE),
    findFileIdInFolder(folderId, TEAM_FRONT_FILE),
    findFileIdInFolder(folderId, TEAM_DRUGS_FILE),
  ])
  if (!members || !front || !drugs) {
    lastMissAt = Date.now()
    return null
  }
  const files = { members, front, drugs }
  localStorage.setItem(DOCTOR_TEAM_KEY, JSON.stringify(files))
  return files
}

export async function readMembers(membersFileId: string): Promise<TeamMembersFile> {
  const data = await readJsonById<TeamMembersFile>(membersFileId)
  return { doctorEmail: data?.doctorEmail ?? '', members: Array.isArray(data?.members) ? data.members : [] }
}

const INVITE_MESSAGE =
  'دعوة لاستخدام منظومة عيادة د. إيناس. افتح رابط المنظومة وسجّل الدخول بهذا الحساب ثم اضغط "ربط بالعيادة".'

/** Shares the right files with a new team member and records them in the members file. */
export async function addTeamMember(doctorEmail: string, email: string, role: MemberRole): Promise<void> {
  const clean = email.trim().toLowerCase()
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean)) throw new Error('invalid email')
  const files = await ensureDoctorTeam(doctorEmail)
  await shareFileWithUser(files.members, clean, 'reader', INVITE_MESSAGE)
  if (role === 'secretary') await shareFileWithUser(files.front, clean, 'writer')
  else await shareFileWithUser(files.drugs, clean, 'writer')

  const current = await readMembers(files.members)
  const members = current.members.filter((m) => m.email !== clean)
  members.push({ email: clean, role, addedAt: Date.now() })
  const { writeJsonById } = await import('./googleDriveService')
  await writeJsonById(files.members, { doctorEmail: current.doctorEmail || doctorEmail, members })
}

/** Stops sharing every team file with this person and removes them from the list. */
export async function removeTeamMember(doctorEmail: string, email: string): Promise<void> {
  const clean = email.trim().toLowerCase()
  const files = await ensureDoctorTeam(doctorEmail)
  for (const fileId of [files.members, files.front, files.drugs]) {
    const perms = await listFilePermissions(fileId)
    for (const p of perms) {
      if (p.type === 'user' && p.role !== 'owner' && p.emailAddress?.toLowerCase() === clean) {
        await removeFilePermission(fileId, p.id)
      }
    }
  }
  const current = await readMembers(files.members)
  const { writeJsonById } = await import('./googleDriveService')
  await writeJsonById(files.members, {
    doctorEmail: current.doctorEmail || doctorEmail,
    members: current.members.filter((m) => m.email !== clean),
  })
}

/* ---------------- member side ---------------- */

export function getMemberLink(email?: string | null): MemberLink | null {
  try {
    const raw = localStorage.getItem(MEMBER_LINK_KEY)
    const link = raw ? (JSON.parse(raw) as MemberLink) : null
    if (!link) return null
    if (email && link.email !== email.trim().toLowerCase()) return null
    return link
  } catch {
    return null
  }
}

export function clearMemberLink(): void {
  localStorage.removeItem(MEMBER_LINK_KEY)
}

/**
 * Uses the files the member picked to find their role. Throws a readable error
 * if the files are not the clinic's or this Gmail is not on the team.
 */
export async function linkMemberFromPicked(
  email: string,
  picked: { id: string; name: string }[],
): Promise<MemberLink> {
  const clean = email.trim().toLowerCase()
  const byName = (n: string) => picked.find((f) => f.name === n)?.id
  const members = byName(TEAM_MEMBERS_FILE)
  if (!members) throw new Error(`اختر الملف ${TEAM_MEMBERS_FILE} مع ملفات العيادة`)
  const team = await readMembers(members)
  const me = team.members.find((m) => m.email === clean)
  if (!me) throw new Error('هذا الحساب غير مضاف في فريق العيادة. اطلب من الدكتورة إضافته من الإعدادات.')
  const link: MemberLink = { email: clean, role: me.role, members }
  if (me.role === 'secretary') {
    link.front = byName(TEAM_FRONT_FILE)
    if (!link.front) throw new Error(`اختر الملف ${TEAM_FRONT_FILE} أيضاً`)
  } else {
    link.drugs = byName(TEAM_DRUGS_FILE)
    if (!link.drugs) throw new Error(`اختر الملف ${TEAM_DRUGS_FILE} أيضاً`)
  }
  localStorage.setItem(MEMBER_LINK_KEY, JSON.stringify(link))
  return link
}

/** Checks that a saved link is still valid (the doctor may have removed the member). */
export async function confirmMemberLink(link: MemberLink): Promise<MemberLink | null> {
  try {
    const team = await readMembers(link.members)
    const me = team.members.find((m) => m.email === link.email)
    if (!me || me.role !== link.role) return null
    return link
  } catch {
    return null
  }
}
