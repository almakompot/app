import { useEffect, useState } from 'react'
import { useDoctorAuthStore } from '../../stores/useDoctorAuthStore'
import { useDoctorStore } from '../../stores/useDoctorStore'
import { DoctorPatientView } from '../../pages/doctor/DoctorPatientView'
import type { DoctorPatient } from '../../types/doctor'

export function DoctorShell() {
  const { doctorName, logout } = useDoctorAuthStore()
  const { patients, selectedPatientId, loading, fetchPatients, selectPatient } =
    useDoctorStore()
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchPatients()
  }, [fetchPatients])

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col">
        {/* Sidebar header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">CareLink AI</h1>
              <p className="text-xs text-gray-500">Doctor Portal</p>
            </div>
          </div>
        </div>

        {/* Patient list */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-3 py-2">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2">
              Patients
            </h2>
          </div>
          <div className="px-3 pb-2">
            <div className="relative">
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
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patients..."
                className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50"
              />
            </div>
          </div>
          {loading && patients.length === 0 ? (
            <p className="px-4 py-2 text-sm text-gray-400">Loading...</p>
          ) : (
            <nav className="space-y-0.5 px-2">
              {filteredPatients.map((patient: DoctorPatient) => (
                <button
                  key={patient.id}
                  onClick={() => selectPatient(patient.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${
                    selectedPatientId === patient.id
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        selectedPatientId === patient.id
                          ? 'bg-indigo-200 text-indigo-800'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {patient.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        {patient.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {timeAgo(patient.lastActivity)}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* Doctor info + logout */}
        <div className="p-3 border-t border-gray-200">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-medium">
                CN
              </div>
              <span className="text-sm font-medium text-gray-700 truncate">
                {doctorName}
              </span>
            </div>
            <button
              onClick={logout}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <header className="sticky top-0 bg-white border-b border-gray-200 px-6 py-3 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">
              {selectedPatientId
                ? patients.find((p) => p.id === selectedPatientId)?.name ??
                  'Patient'
                : 'Dashboard'}
            </h2>
            {selectedPatientId && (
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                ID: {selectedPatientId}
              </span>
            )}
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          <DoctorPatientView />
        </div>
      </main>
    </div>
  )
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / 3600000)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
