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
      <header className="sticky top-0 z-30 flex items-center gap-4 px-4 py-3">
        {/* User avatar */}
        <button
          className="w-14 h-14 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center shrink-0"
          aria-label="User settings"
          onClick={() => setShowSettings(!showSettings)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </button>

        {/* Search bar */}
        <div className="flex-1 bg-white rounded-full px-5 py-2 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <span className="text-sm text-[var(--color-primary-muted)]">Search</span>
        </div>

        {/* Bell icon */}
        <button
          className="relative w-9 h-9 flex items-center justify-center shrink-0"
          aria-label="Notifications"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 min-w-[16px] h-4 px-1 bg-[var(--color-danger)] rounded-full text-[10px] text-white font-bold flex items-center justify-center">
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
