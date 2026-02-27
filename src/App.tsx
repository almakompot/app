import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { MainPage } from './pages/MainPage'
import { DetailsPage } from './pages/DetailsPage'
import { LogsPage } from './pages/LogsPage'
import { ConsultationPage } from './pages/ConsultationPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/details" element={<DetailsPage />} />
          <Route path="/logs" element={<LogsPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
