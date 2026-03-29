import { useState, useRef } from 'react'
import { PhotoLocationSheet } from '../components/PhotoLocationSheet'

const INSTRUCTIONS = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    text: 'Set a reminder for tomorrow morning for any unmarked sights along the way',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
    text: 'Photograph the poster',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    text: 'Check off already discovered brain-pollution',
  },
]

export function MapPage() {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPhotoPreview(url)
    // reset so same file can be re-selected if needed
    e.target.value = ''
  }

  const handleCameraClick = () => {
    fileInputRef.current?.click()
  }

  const handleClose = () => {
    if (photoPreview) URL.revokeObjectURL(photoPreview)
    setPhotoPreview(null)
  }

  const handleUseGps = () => {
    // GPS location logic would go here
    handleClose()
  }

  return (
    // h-full fills the flex-1 main area in AppShell without scrolling
    <div className="relative h-full overflow-hidden bg-[#111827]">
      {/* ── Map placeholder ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      {/* subtle road lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <line x1="50%" y1="0" x2="40%" y2="100%" stroke="white" strokeWidth="18" />
        <line x1="0" y1="35%" x2="100%" y2="45%" stroke="white" strokeWidth="10" />
        <line x1="0" y1="65%" x2="100%" y2="60%" stroke="white" strokeWidth="8" />
        <line x1="20%" y1="0" x2="25%" y2="100%" stroke="white" strokeWidth="6" />
        <line x1="75%" y1="0" x2="70%" y2="100%" stroke="white" strokeWidth="6" />
      </svg>

      {/* ── Header ── */}
      <div className="relative z-10 px-4 pt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-white text-xl font-bold mb-2">Map</h2>
          <ul className="space-y-1.5">
            {INSTRUCTIONS.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-300 text-xs leading-snug">
                <span className="mt-0.5 shrink-0 opacity-70">{item.icon}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <button className="shrink-0 bg-purple-500 hover:bg-purple-600 active:bg-purple-700 text-white rounded-full px-4 py-2 text-sm font-semibold shadow transition-colors whitespace-nowrap">
          Where is it?
        </button>
      </div>

      {/* ── Camera FAB ── */}
      <button
        onClick={handleCameraClick}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 active:bg-green-700 shadow-lg flex items-center justify-center transition-colors"
        aria-label="Take photo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      </button>

      {/* Hidden file input — accepts camera on mobile */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={handleFileChange}
        aria-hidden="true"
      />

      {/* ── Photo location sheet ──
          Rendered with z-20 so the BottomNav (z-30) covers its bottom edge.
          This anchors the sheet to the nav top on every screen size. */}
      {photoPreview && (
        <PhotoLocationSheet
          photoUrl={photoPreview}
          onClose={handleClose}
          onUseGps={handleUseGps}
        />
      )}
    </div>
  )
}
