import { StatsOverview } from '../features/stats/StatsOverview'
import { NoteInput } from '../features/notes/NoteInput'

export function MainPage() {
  return (
    <div className="p-4 space-y-6">
      <section>
        <h2 className="text-xl font-semibold mb-1">Welcome back</h2>
        <p className="text-sm text-[var(--color-text-secondary)]">
          How are you feeling today?
        </p>
      </section>

      <StatsOverview />
      <NoteInput />
    </div>
  )
}
