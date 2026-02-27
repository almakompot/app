import { create } from 'zustand'
import type { Notification } from '../types/user'
import * as notificationsApi from '../api/notifications'

interface NotificationState {
  notifications: Notification[]
  unreadCount: number
  loading: boolean
  fetchNotifications: () => Promise<void>
  markRead: (id: string) => Promise<void>
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,
  loading: false,

  fetchNotifications: async () => {
    set({ loading: true })
    try {
      const { items, unreadCount } = await notificationsApi.getNotifications()
      set({ notifications: items, unreadCount, loading: false })
    } catch {
      set({ loading: false })
    }
  },

  markRead: async (id) => {
    await notificationsApi.markNotificationRead(id)
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }))
  },
}))
