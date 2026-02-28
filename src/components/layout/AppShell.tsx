import { Outlet, useLocation } from 'react-router-dom'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'

const PAGE_TITLES: Record<string, string> = {
  '/': 'Health Logger',
  '/details': 'Visual Summaries',
  '/logs': 'History',
  '/consultation': 'Consultation',
}

export function AppShell() {
  const location = useLocation()
  const title = PAGE_TITLES[location.pathname] || 'Health Logger'

  return (
    <div className="flex flex-col h-[100dvh] w-full max-w-lg mx-auto bg-[var(--color-bg)]">
      <TopBar title={title} />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
