import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../utils/cn'

const tabs = [
  {
    to: '/',
    label: 'Home',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    to: '/details',
    label: 'Charts',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
  {
    to: '/logs',
    label: 'History',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    to: '/consultation',
    label: 'Consult',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
        <path d="M8 15v1a6 6 0 0 0 6 6h0a6 6 0 0 0 6-6v-4"/>
        <circle cx="20" cy="10" r="2"/>
      </svg>
    ),
  },
]

export function BottomNav() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const activeIndex = tabs.findIndex((t) => t.to === location.pathname)

  return (
    <nav
      className={cn(
        'sticky bottom-0 z-30 px-4 pb-[env(safe-area-inset-bottom)] pb-2 pt-2',
        isHome ? 'bg-[var(--color-primary)] -mt-px' : 'bg-transparent',
      )}
    >
      {/* Page indicator dots */}
      <div className="flex justify-center gap-1.5 mb-2">
        {tabs.map((tab, i) => (
          <div
            key={tab.to}
            className={cn(
              'rounded-full transition-all duration-300',
              i === activeIndex
                ? 'w-4 h-1.5 bg-[var(--color-primary)]'
                : isHome
                  ? 'w-1.5 h-1.5 bg-white/60'
                  : 'w-1.5 h-1.5 bg-[var(--color-primary)]/30',
            )}
          />
        ))}
      </div>

      <div
        className={cn(
          'flex items-center justify-around rounded-full py-2 px-2',
          isHome ? 'bg-white shadow-lg' : 'bg-[var(--color-primary)]',
        )}
      >
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 py-1.5 px-4 text-[8px] transition-all duration-200 rounded-full',
                isHome
                  ? isActive
                    ? 'text-[var(--color-primary)] scale-110'
                    : 'text-[var(--color-primary)] opacity-40'
                  : isActive
                    ? 'text-white scale-110'
                    : 'text-white/60',
              )
            }
          >
            {tab.icon}
            <span>{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
