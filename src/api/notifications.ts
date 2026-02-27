import { apiFetch } from './client'
import type { Notification } from '../types/user'
import { PATIENT_ID } from '../config'

interface NotificationsResponse {
  items: Notification[]
  unreadCount: number
}

export async function getNotifications(
  _unreadOnly = false,
): Promise<NotificationsResponse> {
  const items = await apiFetch<Notification[]>(
    `/Patient/${PATIENT_ID}/notifications`,
  )
  const unreadCount = items.filter((n) => !n.read).length
  return { items, unreadCount }
}

export async function markNotificationRead(id: string): Promise<void> {
  // Backend doesn't expose a mark-read endpoint yet; handle client-side only
  void id
}
