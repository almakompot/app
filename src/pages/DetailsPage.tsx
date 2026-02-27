export function DetailsPage() {
  return (
    <div className="p-4 space-y-6">
      <h2 className="text-xl font-semibold">Health Details</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Visualize your health trends over time.
      </p>

      <div className="bg-[var(--color-bg)] rounded-xl p-4 h-48 flex items-center justify-center">
        <p className="text-sm text-[var(--color-text-secondary)]">
          Charts will appear here once you have logged some notes.
        </p>
      </div>
    </div>
  )
}
