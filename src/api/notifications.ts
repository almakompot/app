import { apiFetch, apiPatch } from './client'
import type { Notification } from '../types/user'

interface NotificationsResponse {
  items: Notification[]
  unreadCount: number
}

export async function getNotifications(
  unreadOnly = false,
): Promise<NotificationsResponse> {
  const params = unreadOnly ? '?unreadOnly=true' : ''
  return apiFetch<NotificationsResponse>(`/notifications${params}`)
}

export async function markNotificationRead(id: string): Promise<void> {
  await apiPatch(`/notifications/${id}/read`, {})
}
