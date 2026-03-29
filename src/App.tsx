import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { MainPage } from './pages/MainPage'
import { DetailsPage } from './pages/DetailsPage'
import { LogsPage } from './pages/LogsPage'
import { ConsultationPage } from './pages/ConsultationPage'
import { MapPage } from './pages/MapPage'
import { DoctorRoute } from './pages/doctor/DoctorRoute'

export default function App() {
  return (
    <BrowserRouter>
      <DeviceGate />
    </BrowserRouter>
  )
}

function DeviceGate() {
  const { pathname } = useLocation()
  const isDoctorRoute = pathname.startsWith('/doctor')

  return (
    <>
      {/* Mobile-only gate: blocks desktop users on patient routes */}
      {!isDoctorRoute && (
        <div className="hidden md:flex fixed inset-0 z-[9999] bg-white items-center justify-center">
          <div className="flex flex-col items-center gap-6 p-8 max-w-sm text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              This app is designed for mobile
            </h1>
            <img
              src="/qr.svg"
              alt="QR code to open on mobile"
              className="w-48 h-48"
            />
            <p className="text-gray-500 text-sm">
              Scan the QR code or copy the link below
            </p>
            <button
              onClick={() =>
                navigator.clipboard.writeText(
                  'https://pulzo-app.vercel.app/',
                )
              }
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors text-sm text-gray-700 select-all"
              title="Click to copy"
            >
              <span>pulzo-app.vercel.app</span>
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
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
            <a
              href="/doctor"
              className="text-sm text-[var(--color-primary)] hover:underline mt-2"
            >
              Doctor? Access the portal here
            </a>
          </div>
        </div>
      )}

      {/* Desktop-only gate: blocks mobile users on doctor routes */}
      {isDoctorRoute && (
        <div className="md:hidden fixed inset-0 z-[9999] bg-white flex items-center justify-center p-6">
          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-900 mb-2">
              Doctor Portal is desktop only
            </h1>
            <p className="text-gray-500 text-sm mb-4">
              Please open this page on a desktop browser.
            </p>
            <a
              href="/"
              className="text-sm text-[var(--color-primary)] hover:underline"
            >
              Go to Patient App
            </a>
          </div>
        </div>
      )}

      <Routes>
        {/* Patient routes */}
        <Route element={<AppShell />}>
          <Route path="/map" element={<MapPage />} />
          <Route path="/" element={<MainPage />} />
          <Route path="/details" element={<DetailsPage />} />
          <Route path="/logs" element={<LogsPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
        </Route>

        {/* Doctor routes */}
        <Route path="/doctor" element={<DoctorRoute />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
