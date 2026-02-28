import { apiFetch } from './client'
import type { Notification } from '../types/user'
import { PATIENT_ID } from '../config'

/** Backend returns unread ClinicalNote objects */
interface BackendClinicalNote {
  id: string
  patientId: string
  doctorId: string
  patientFriendlyExplanation: string
  isReadByPatient: boolean
  createdAt: string
}

interface NotificationsResponse {
  items: Notification[]
  unreadCount: number
}

export async function getNotifications(
  _unreadOnly = false,
): Promise<NotificationsResponse> {
  const notes = await apiFetch<BackendClinicalNote[]>(
    `/Patient/${PATIENT_ID}/notifications`,
  )
  const items: Notification[] = notes.map((n) => ({
    id: n.id,
    patientId: n.patientId,
    doctorId: n.doctorId,
    patientFriendlyExplanation: n.patientFriendlyExplanation,
    isReadByPatient: n.isReadByPatient,
    createdAt: n.createdAt,
  }))
  const unreadCount = items.filter((n) => !n.isReadByPatient).length
  return { items, unreadCount }
}

export async function markNotificationRead(id: string): Promise<void> {
  // Backend doesn't expose a mark-read endpoint yet; handle client-side only
  void id
}
