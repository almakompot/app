import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useDoctorStore } from '../../stores/useDoctorStore'
import { useDoctorAuthStore } from '../../stores/useDoctorAuthStore'
import { useAudioRecorder } from '../../features/notes/useAudioRecorder'
import type { BackendDiaryEntry } from '../../types/note'
import type { DoctorNote } from '../../types/doctor'

type Range = '7' | '14' | '30' | 'all'

export function DoctorPatientView() {
  const { history, loading, submitting, lastNote, submitNote } =
    useDoctorStore()
  const doctorId = useDoctorAuthStore((s) => s.doctorId)
  const selectedPatientId = useDoctorStore((s) => s.selectedPatientId)

  const [range, setRange] = useState<Range>('30')
  const [noteText, setNoteText] = useState('')
  const [showSoap, setShowSoap] = useState<DoctorNote | null>(null)
  const [mode, setMode] = useState<'text' | 'voice'>('voice')
  const {
    isRecording,
    transcript,
    duration,
    error: micError,
    startRecording,
    stopRecording,
    clearRecording,
  } = useAudioRecorder()

  if (!selectedPatientId) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p className="text-lg">Select a patient from the sidebar</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>Loading patient history...</p>
      </div>
    )
  }

  if (!history) return null

  const now = Date.now()
  const rangeDays = range === 'all' ? Infinity : parseInt(range)
  const cutoff = range === 'all' ? 0 : now - rangeDays * 86400000

  const filteredLogs = history.diaryLogs
    .filter((l) => new Date(l.createdAt).getTime() >= cutoff)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )

  const chartData = [...filteredLogs]
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    )
    .map((l) => ({
      date: new Date(l.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      Mood: l.moodScore,
      Stress: l.stressLevel,
      Energy: l.energyLevel,
    }))

  const handleSubmitNote = async () => {
    if (!doctorId || !selectedPatientId) return
    if (mode === 'text' && !noteText.trim()) return
    if (mode === 'voice' && !transcript) return

    const note = await submitNote({
      patientId: selectedPatientId,
      doctorId,
      text: mode === 'voice' ? transcript! : noteText,
    })
    if (note) {
      setNoteText('')
      clearRecording()
      setShowSoap(note)
    }
  }

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Range selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-600">Show last:</span>
        {(['7', '14', '30', 'all'] as Range[]).map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              range === r
                ? 'bg-[var(--color-primary)] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {r === 'all' ? 'All' : `${r}D`}
          </button>
        ))}
        <span className="text-sm text-gray-400 ml-2">
          {filteredLogs.length} entries
        </span>
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">
            Health Trends
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="Mood"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="Stress"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="Energy"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Diary logs table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800">Patient Diary Logs</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-2 font-medium text-gray-600">
                  Date
                </th>
                <th className="text-left px-4 py-2 font-medium text-gray-600">
                  Entry
                </th>
                <th className="text-center px-4 py-2 font-medium text-gray-600">
                  Mood
                </th>
                <th className="text-center px-4 py-2 font-medium text-gray-600">
                  Stress
                </th>
                <th className="text-center px-4 py-2 font-medium text-gray-600">
                  Energy
                </th>
                <th className="text-left px-4 py-2 font-medium text-gray-600">
                  AI Feedback
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLogs.map((log: BackendDiaryEntry) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                    {new Date(log.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="px-4 py-3 text-gray-800 max-w-xs truncate">
                    {log.rawText}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                        (log.moodScore ?? 0) >= 7
                          ? 'bg-green-100 text-green-700'
                          : (log.moodScore ?? 0) >= 4
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {log.moodScore ?? '--'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                        (log.stressLevel ?? 0) <= 3
                          ? 'bg-green-100 text-green-700'
                          : (log.stressLevel ?? 0) <= 6
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {log.stressLevel ?? '--'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                        (log.energyLevel ?? 0) >= 7
                          ? 'bg-green-100 text-green-700'
                          : (log.energyLevel ?? 0) >= 4
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {log.energyLevel ?? '--'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 max-w-sm truncate">
                    {log.aiPatientFeedback}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Past doctor notes */}
      {history.doctorNotes.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">
              Past Clinical Notes
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            {history.doctorNotes.map((note: DoctorNote) => (
              <div key={note.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">
                    {new Date(note.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  <button
                    onClick={() =>
                      setShowSoap(showSoap?.id === note.id ? null : note)
                    }
                    className="text-xs text-[var(--color-primary)] hover:underline"
                  >
                    {showSoap?.id === note.id ? 'Hide SOAP' : 'View SOAP'}
                  </button>
                </div>
                <p className="text-sm text-gray-700">{note.rawDictation}</p>
                {showSoap?.id === note.id && <SoapDisplay note={note} />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Doctor dictation input + SOAP output — side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Input */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">
            Add Clinical Note
          </h3>

          {/* Voice / Text toggle */}
          <div className="flex gap-1 mb-3 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMode('voice')}
              className={`flex-1 py-1.5 text-sm rounded-md transition-colors ${
                mode === 'voice'
                  ? 'bg-white shadow-sm font-medium'
                  : 'text-gray-500'
              }`}
            >
              Voice
            </button>
            <button
              onClick={() => setMode('text')}
              className={`flex-1 py-1.5 text-sm rounded-md transition-colors ${
                mode === 'text'
                  ? 'bg-white shadow-sm font-medium'
                  : 'text-gray-500'
              }`}
            >
              Text
            </button>
          </div>

          {mode === 'text' ? (
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Type your clinical notes or dictation..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              rows={4}
            />
          ) : (
            <div className="rounded-lg border border-gray-300 p-4 text-center space-y-3">
              {isRecording ? (
                <>
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-sm font-medium">Recording...</span>
                    <span className="text-sm text-gray-500">
                      {formatDuration(duration)}
                    </span>
                  </div>
                  <button
                    onClick={stopRecording}
                    className="py-2 px-6 rounded-lg bg-red-500 text-white text-sm font-medium"
                  >
                    Stop
                  </button>
                </>
              ) : transcript ? (
                <>
                  <p className="text-sm text-green-600 font-medium">
                    Transcription ready
                  </p>
                  <p className="text-xs text-gray-600 mt-1">{transcript}</p>
                  <button
                    onClick={clearRecording}
                    className="text-xs text-gray-500 underline"
                  >
                    Discard and re-record
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={startRecording}
                    className="w-14 h-14 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center mx-auto"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                  </button>
                  <p className="text-xs text-gray-500">
                    Tap to start recording
                  </p>
                </>
              )}
              {micError && (
                <p className="text-xs text-red-500">{micError}</p>
              )}
            </div>
          )}

          <div className="flex items-center justify-between mt-3">
            <p className="text-xs text-gray-400">
              AI will generate a SOAP note from your input
            </p>
            <button
              onClick={handleSubmitNote}
              disabled={
                submitting ||
                (mode === 'text' && !noteText.trim()) ||
                (mode === 'voice' && !transcript)
              }
              className="px-6 py-2 bg-[var(--color-primary)] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {submitting ? 'Processing...' : 'Generate SOAP Note'}
            </button>
          </div>
        </div>

        {/* Right: SOAP Output */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">
            Generated SOAP Note
          </h3>
          {lastNote ? (
            <SoapDisplay note={lastNote} />
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
              <p>Submit a clinical note to generate a SOAP summary</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SoapDisplay({ note }: { note: DoctorNote }) {
  return (
    <div className="mt-3 space-y-3 text-sm">
      <div className="bg-gray-50 rounded-lg p-3">
        <p className="font-medium text-gray-700 mb-1">Subjective</p>
        <p className="text-gray-600">{note.soapSubjective}</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-3">
        <p className="font-medium text-gray-700 mb-1">Objective</p>
        <p className="text-gray-600">{note.soapObjective}</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-3">
        <p className="font-medium text-gray-700 mb-1">Assessment</p>
        <p className="text-gray-600">{note.soapAssessment}</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-3">
        <p className="font-medium text-gray-700 mb-1">Plan</p>
        <p className="text-gray-600 whitespace-pre-line">{note.soapPlan}</p>
      </div>
      <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
        <p className="font-medium text-blue-700 mb-1">
          Patient-Friendly Summary
        </p>
        <p className="text-blue-600">{note.patientFriendlyExplanation}</p>
      </div>
    </div>
  )
}
