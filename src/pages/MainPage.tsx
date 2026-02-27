export function MainPage() {
  return (
    <div className="p-4 space-y-6">
      <section>
        <h2 className="text-xl font-semibold mb-1">Welcome back</h2>
        <p className="text-sm text-[var(--color-text-secondary)]">
          How are you feeling today?
        </p>
      </section>

      <section className="bg-[var(--color-bg)] rounded-xl p-4">
        <h3 className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">
          Statistics Overview
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[var(--color-surface)] rounded-lg p-3 shadow-sm">
            <p className="text-xs text-[var(--color-text-secondary)]">Total Logs</p>
            <p className="text-2xl font-bold text-[var(--color-primary)]">--</p>
          </div>
          <div className="bg-[var(--color-surface)] rounded-lg p-3 shadow-sm">
            <p className="text-xs text-[var(--color-text-secondary)]">Avg Mood</p>
            <p className="text-2xl font-bold text-[var(--color-success)]">--</p>
          </div>
          <div className="bg-[var(--color-surface)] rounded-lg p-3 shadow-sm">
            <p className="text-xs text-[var(--color-text-secondary)]">Avg Energy</p>
            <p className="text-2xl font-bold text-[var(--color-info)]">--</p>
          </div>
          <div className="bg-[var(--color-surface)] rounded-lg p-3 shadow-sm">
            <p className="text-xs text-[var(--color-text-secondary)]">Trend</p>
            <p className="text-2xl font-bold text-[var(--color-text-secondary)]">--</p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg)] rounded-xl p-4">
        <h3 className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">
          Add a Note
        </h3>
        <div className="space-y-3">
          <textarea
            className="w-full rounded-lg border border-[var(--color-border)] p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--color-surface)]"
            rows={3}
            placeholder="How are you feeling? Describe any symptoms..."
          />
          <div className="flex gap-2">
            <button className="flex-1 py-2.5 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium">
              Save Note
            </button>
            <button className="py-2.5 px-4 rounded-lg border border-[var(--color-border)] text-sm font-medium flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
              Voice
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
