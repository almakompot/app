import { useEffect } from 'react'
import { useNotificationStore } from '../../stores/useNotificationStore'
import { formatRelative } from '../../utils/formatDate'

interface Props {
  onClose: () => void
}

export function NotificationPanel({ onClose }: Props) {
  const { notifications, loading, fetchNotifications, markRead } = useNotificationStore()

  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/20"
        onClick={onClose}
      />
      <div role="dialog" aria-modal="true" className="fixed top-0 right-0 z-50 w-full max-w-sm h-[60vh] bg-[var(--color-surface)] shadow-xl rounded-bl-2xl overflow-hidden flex flex-col animate-slide-down">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
          <h2 className="text-base font-semibold">Notifications</h2>
          <button
            onClick={onClose}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text)] text-xl leading-none"
            aria-label="Close notifications"
          >
            &times;
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-sm text-[var(--color-text-secondary)]">
              Loading...
            </div>
          ) : notifications.length === 0 ? (
            <div className="p-4 text-center text-sm text-[var(--color-text-secondary)]">
              No notifications yet.
            </div>
          ) : (
            notifications.map((n) => (
              <button
                key={n.id}
                onClick={() => !n.isReadByPatient && markRead(n.id)}
                className={`w-full text-left px-4 py-3 border-b border-[var(--color-border)] transition-colors ${!n.isReadByPatient ? 'bg-blue-50 hover:bg-blue-100' : 'hover:bg-gray-50'}`}
              >
                <div className="flex items-start gap-2">
                  {!n.isReadByPatient && (
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[var(--color-primary)] shrink-0" />
                  )}
                  <div>
                    <p className="text-sm text-[var(--color-text)]">{n.patientFriendlyExplanation}</p>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                      {formatRelative(n.createdAt)}
                    </p>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  )
}
