import { useState, useEffect } from 'react'
import { useNotificationStore } from '../../stores/useNotificationStore'
import { NotificationPanel } from './NotificationPanel'
import { UserSettingsPanel } from './UserSettingsPanel'

export function TopBar() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const { unreadCount, fetchNotifications } = useNotificationStore()

  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <button
          className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-sm font-semibold"
          aria-label="User settings"
          onClick={() => setShowSettings(!showSettings)}
        >
          U
        </button>

        <h1 className="text-lg font-semibold text-[var(--color-text)]">
          Health Logger
        </h1>

        <button
          className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100"
          aria-label="Notifications"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          {unreadCount > 0 && (
            <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-[var(--color-danger)] rounded-full text-[10px] text-white font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </header>

      {showSettings && (
        <UserSettingsPanel onClose={() => setShowSettings(false)} />
      )}

      {showNotifications && (
        <NotificationPanel onClose={() => setShowNotifications(false)} />
      )}
    </>
  )
}
