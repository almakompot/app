import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { MainPage } from './pages/MainPage'
import { DetailsPage } from './pages/DetailsPage'
import { LogsPage } from './pages/LogsPage'
import { ConsultationPage } from './pages/ConsultationPage'

export default function App() {
  return (
    <>
      {/* Mobile-only gate: blocks desktop users with a QR code */}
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
            Scan the QR code to open on your phone
          </p>
        </div>
      </div>

      <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/details" element={<DetailsPage />} />
          <Route path="/logs" element={<LogsPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}
