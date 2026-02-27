import { useEffect } from 'react'

interface Props {
  onClose: () => void
}

export function UserSettingsPanel({ onClose }: Props) {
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
      <div role="dialog" aria-modal="true" className="fixed top-0 left-0 z-50 w-full max-w-sm h-[60vh] bg-[var(--color-surface)] shadow-xl rounded-br-2xl overflow-hidden flex flex-col animate-slide-down">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
          <h2 className="text-base font-semibold">Settings</h2>
          <button
            onClick={onClose}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text)] text-xl leading-none"
            aria-label="Close settings"
          >
            &times;
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {/* Profile */}
          <div className="px-4 py-4 border-b border-[var(--color-border)] flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-semibold">
              A
            </div>
            <div>
              <p className="text-sm font-semibold">Alex</p>
              <p className="text-xs text-[var(--color-text-secondary)]">alex@example.com</p>
            </div>
          </div>

          {/* Settings items */}
          <div className="py-2">
            <button className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 flex items-center justify-between">
              <span>Notifications</span>
              <span className="text-[var(--color-text-secondary)]">On</span>
            </button>
            <button className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 flex items-center justify-between">
              <span>Theme</span>
              <span className="text-[var(--color-text-secondary)]">Light</span>
            </button>
            <button className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 flex items-center justify-between">
              <span>Language</span>
              <span className="text-[var(--color-text-secondary)]">English</span>
            </button>
            <button className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50">
              Privacy Policy
            </button>
            <button className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50">
              About
            </button>
          </div>

          <div className="px-4 py-3 border-t border-[var(--color-border)]">
            <button className="w-full py-2.5 rounded-lg border border-[var(--color-danger)] text-[var(--color-danger)] text-sm font-medium">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
