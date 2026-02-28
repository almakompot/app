import { create } from 'zustand'
import type { Notification } from '../types/user'
import * as notificationsApi from '../api/notifications'

interface NotificationState {
  notifications: Notification[]
  unreadCount: number
  loading: boolean
  error: string | null
  fetchNotifications: () => Promise<void>
  markRead: (id: string) => Promise<void>
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,

  fetchNotifications: async () => {
    set({ loading: true, error: null })
    try {
      const { items, unreadCount } = await notificationsApi.getNotifications()
      set({ notifications: items, unreadCount, loading: false })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Something went wrong'
      set({ error: message, loading: false })
    }
  },

  markRead: async (id) => {
    try {
      await notificationsApi.markNotificationRead(id)
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, isReadByPatient: true } : n,
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      }))
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Something went wrong'
      set({ error: message })
    }
  },
}))
