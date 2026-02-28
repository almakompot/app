import { useNavigate } from 'react-router-dom'

export function ConsultationPage() {
  const navigate = useNavigate()

  return (
    <div className="px-4 pb-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => navigate(-1)} className="text-[var(--color-text)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h2 className="flex-1 text-center text-lg font-semibold text-[var(--color-primary)]">Consultation</h2>
        <div className="w-6" />
      </div>

      <p className="text-sm text-center text-[var(--color-text-secondary)]">
        Connect with a healthcare professional for advice.
      </p>

      {/* Talk to a Professional card */}
      <div className="bg-white rounded-2xl p-8 text-center space-y-4 mt-4">
        {/* Stethoscope icon */}
        <div className="w-16 h-16 mx-auto bg-[var(--color-primary)] rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
            <path d="M8 15v1a6 6 0 0 0 6 6h0a6 6 0 0 0 6-6v-4"/>
            <circle cx="20" cy="10" r="2"/>
          </svg>
        </div>

        <h3 className="text-lg font-bold text-[var(--color-text)]">Talk to a Professional</h3>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Get personalized health advice from qualified healthcare professionals.
        </p>

        <button className="w-full py-3 rounded-full bg-[var(--color-primary)] text-white text-sm font-medium">
          Connect Now
        </button>
        <button className="w-full py-3 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] text-sm font-medium">
          Book a Consultation
        </button>
      </div>
    </div>
  )
}
