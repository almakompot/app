import { useRef, useCallback, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'
import { MainPage } from '../../pages/MainPage'
import { DetailsPage } from '../../pages/DetailsPage'
import { LogsPage } from '../../pages/LogsPage'
import { ConsultationPage } from '../../pages/ConsultationPage'
import { NoteInput } from '../../features/notes/NoteInput'

const PAGES = ['/', '/details', '/logs', '/consultation'] as const

const PAGE_TITLES: Record<string, string> = {
  '/': 'Health Logger',
  '/details': 'Visual Summaries',
  '/logs': 'History',
  '/consultation': 'Consultation',
}

const PAGE_COMPONENTS = [MainPage, DetailsPage, LogsPage, ConsultationPage]

export function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const currentIndex = Math.max(0, PAGES.indexOf(location.pathname as typeof PAGES[number]))
  const title = PAGE_TITLES[location.pathname] || 'Health Logger'

  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)
  const [dragOffset, setDragOffset] = useState(0)
  const [isHorizontalSwipe, setIsHorizontalSwipe] = useState<boolean | null>(null)

  // Scroll each page to top when navigated to
  useEffect(() => {
    const pageEl = containerRef.current?.children[currentIndex] as HTMLElement | undefined
    if (pageEl) pageEl.scrollTop = 0
  }, [currentIndex])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
    setIsHorizontalSwipe(null)
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return
    const dx = e.touches[0].clientX - touchStartX.current
    const dy = e.touches[0].clientY - touchStartY.current

    // Determine swipe direction on first significant movement
    if (isHorizontalSwipe === null) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        setIsHorizontalSwipe(Math.abs(dx) > Math.abs(dy))
        if (Math.abs(dx) <= Math.abs(dy)) return // vertical scroll, bail
      } else {
        return
      }
    }

    if (!isHorizontalSwipe) return

    // Clamp drag at edges with rubber-band effect
    let clampedDx = dx
    if ((currentIndex === 0 && dx > 0) || (currentIndex === PAGES.length - 1 && dx < 0)) {
      clampedDx = dx * 0.2 // rubber band
    }
    setDragOffset(clampedDx)
  }, [currentIndex, isHorizontalSwipe])

  const handleTouchEnd = useCallback(() => {
    const dx = dragOffset
    touchStartX.current = null
    touchStartY.current = null
    setDragOffset(0)
    setIsHorizontalSwipe(null)

    const threshold = window.innerWidth * 0.2
    if (Math.abs(dx) < threshold) return

    if (dx < 0 && currentIndex < PAGES.length - 1) {
      navigate(PAGES[currentIndex + 1])
    } else if (dx > 0 && currentIndex > 0) {
      navigate(PAGES[currentIndex - 1])
    }
  }, [dragOffset, currentIndex, navigate])

  // Each page is 25% of the container (which is 400% of viewport)
  // So to move one page we translate by 25% of container width
  const pageWidthPct = 100 / PAGES.length
  const containerWidth = containerRef.current?.clientWidth || window.innerWidth * PAGES.length
  const dragPct = (dragOffset / containerWidth) * 100

  const translateX = -currentIndex * pageWidthPct + dragPct

  return (
    <div className="flex flex-col h-[100dvh] w-full max-w-lg mx-auto bg-[var(--color-bg)] overflow-hidden">
      <TopBar title={title} />
      <div
        ref={containerRef}
        className="flex-1 flex min-h-0"
        style={{
          transform: `translateX(${translateX}%)`,
          transition: dragOffset !== 0 ? 'none' : 'transform 0.3s ease-out',
          width: `${PAGES.length * 100}%`,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {PAGE_COMPONENTS.map((Page, i) => (
          <div
            key={PAGES[i]}
            className="overflow-y-auto hide-scrollbar relative"
            style={{ width: `${pageWidthPct}%` }}
          >
            <Page />
          </div>
        ))}
      </div>
      {currentIndex === 0 && (
        <div className="flex justify-center -mb-2 -translate-y-3 z-40 relative">
          <NoteInput />
        </div>
      )}
      <BottomNav />
    </div>
  )
}
