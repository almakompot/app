export function LogsPage() {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-semibold">Health Logs</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Your past health notes and AI analysis results.
      </p>

      <div className="bg-[var(--color-bg)] rounded-xl p-6 flex items-center justify-center">
        <p className="text-sm text-[var(--color-text-secondary)]">
          No logs yet. Add a note from the home screen to get started.
        </p>
      </div>
    </div>
  )
}
