export function ConsultationPage() {
  return (
    <div className="p-4 space-y-6">
      <h2 className="text-xl font-semibold">Consultation</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Connect with a healthcare professional for advice.
      </p>

      <div className="bg-[var(--color-bg)] rounded-xl p-6 text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-[var(--color-primary-light)] rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
            <path d="M8 15v1a6 6 0 0 0 6 6h0a6 6 0 0 0 6-6v-4"/>
            <circle cx="20" cy="10" r="2"/>
          </svg>
        </div>
        <h3 className="text-base font-semibold">Talk to a Professional</h3>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Get personalized health advice from qualified healthcare professionals.
        </p>
        <button className="w-full py-3 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium">
          Connect Now
        </button>
        <button className="w-full py-3 rounded-lg border border-[var(--color-border)] text-sm font-medium">
          Book a Consultation
        </button>
      </div>
    </div>
  )
}
