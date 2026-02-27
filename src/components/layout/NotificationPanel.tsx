import { formatRelative } from '../../utils/formatDate'

interface Props {
  onClose: () => void
}

const mockNotifications = [
  { id: '1', message: 'Your last note was analyzed successfully', createdAt: new Date(Date.now() - 300000).toISOString(), read: false },
  { id: '2', message: 'Weekly health summary is ready', createdAt: new Date(Date.now() - 3600000).toISOString(), read: false },
  { id: '3', message: 'Your mood trend is improving!', createdAt: new Date(Date.now() - 86400000).toISOString(), read: true },
]

export function NotificationPanel({ onClose }: Props) {
  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/20"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 z-50 w-full max-w-sm h-[60vh] bg-[var(--color-surface)] shadow-xl rounded-bl-2xl overflow-hidden flex flex-col animate-slide-down">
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
          {mockNotifications.map((n) => (
            <div
              key={n.id}
              className={`px-4 py-3 border-b border-[var(--color-border)] ${!n.read ? 'bg-blue-50' : ''}`}
            >
              <p className="text-sm text-[var(--color-text)]">{n.message}</p>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                {formatRelative(n.createdAt)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
