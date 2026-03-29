interface Props {
  photoUrl: string
  onClose: () => void
  onUseGps: () => void
}

/**
 * Bottom sheet shown after a photo is taken so the user can pin its location.
 *
 * FIX: uses z-20, which is intentionally BELOW the BottomNav (z-30).
 * This means the BottomNav renders on top of the sheet's bottom edge,
 * so the sheet is visually anchored to the nav top rather than the raw
 * viewport/browser bottom edge. On every screen size the visible content
 * of the sheet starts just above the nav — no overlap.
 */
export function PhotoLocationSheet({ photoUrl, onClose, onUseGps }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 max-w-lg mx-auto">
      <div className="bg-[#1e2235] rounded-t-2xl shadow-2xl">
        {/* Photo + question row */}
        <div className="flex items-center gap-3 px-4 pt-4 pb-3">
          <img
            src={photoUrl}
            alt="Taken photo"
            className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border border-white/10"
          />
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm leading-snug">
              Where is the poster?
            </p>
            <p className="text-gray-400 text-xs mt-0.5">
              Tap the map or use GPS
            </p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-white/20 transition-colors text-base leading-none"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Action button — bottom padding keeps it clear of the nav */}
        <div className="px-4 pb-4">
          <button
            onClick={onUseGps}
            className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              <circle cx="12" cy="12" r="9" />
            </svg>
            Use GPS location
          </button>
        </div>
      </div>
    </div>
  )
}
