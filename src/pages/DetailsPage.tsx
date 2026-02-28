import { useEffect, useState } from 'react'
import { useNotesStore } from '../stores/useNotesStore'
import { useStatsStore } from '../stores/useStatsStore'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  Cell,
} from 'recharts'
import type { Note } from '../types/note'

type Range = '7' | '14' | '30' | 'all'

const CATEGORY_COLORS: Record<string, string> = {
  info: '#14b8a6',
  injury: '#ef4444',
  illness: '#f59e0b',
}

export function DetailsPage() {
  const [selectedRange, setSelectedRange] = useState<Range>('30')
  const [activeMetric, setActiveMetric] = useState<'all' | 'mood' | 'stress' | 'energy'>('all')
  const { overview, loading, fetchOverview } = useStatsStore()
  const { notes, fetchNotes } = useNotesStore()

  useEffect(() => {
    fetchOverview()
    fetchNotes()
  }, [fetchOverview, fetchNotes])

  const now = Date.now()
  const rangeDays = selectedRange === 'all' ? Infinity : parseInt(selectedRange)
  const cutoff = selectedRange === 'all' ? 0 : now - rangeDays * 86400000

  const filteredNotes = notes.filter(
    (n) => new Date(n.createdAt).getTime() >= cutoff,
  )

  // Build line chart data
  const chartData = [...filteredNotes]
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .map((n) => ({
      date: new Date(n.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      Mood: n.analysis.scores.mood,
      Stress: n.analysis.scores.stressLevel,
      Energy: n.analysis.scores.energy,
    }))

  // Build category distribution
  const catCounts = filteredNotes.reduce(
    (acc, n) => {
      acc[n.analysis.category] = (acc[n.analysis.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )
  const catData = Object.entries(catCounts).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
    color: CATEGORY_COLORS[name] || '#94a3b8',
  }))

  // Score averages
  const avgScore = (vals: (number | null)[]) => {
    const nums = vals.filter((v): v is number => v !== null)
    return nums.length ? Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10 : null
  }

  const moodAvg = avgScore(filteredNotes.map((n) => n.analysis.scores.mood))
  const stressAvg = avgScore(filteredNotes.map((n) => n.analysis.scores.stressLevel))
  const energyAvg = avgScore(filteredNotes.map((n) => n.analysis.scores.energy))

  // Recent AI insights
  const recentInsights = filteredNotes
    .filter((n) => n.analysis.summary)
    .slice(0, 3)

  const scoreColor = (val: number | null, invert = false) => {
    if (val === null) return 'text-gray-400'
    const v = invert ? 10 - val : val
    if (v >= 7) return 'text-emerald-500'
    if (v >= 4) return 'text-amber-500'
    return 'text-red-500'
  }

  return (
    <div className="px-4 pb-4 space-y-4">
      {/* Range selector */}
      <div className="flex justify-center gap-2">
        {(['7', '14', '30', 'all'] as Range[]).map((r) => (
          <button
            key={r}
            onClick={() => setSelectedRange(r)}
            className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
              selectedRange === r
                ? 'bg-[var(--color-primary)] text-white'
                : 'bg-white text-[var(--color-primary)] border border-[var(--color-primary)]/20'
            }`}
          >
            {r === 'all' ? 'All' : `${r}D`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="h-40 flex items-center justify-center">
          <p className="text-sm text-[var(--color-primary-muted)]">Loading...</p>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center">
          <p className="text-sm text-[var(--color-primary-muted)]">No data for this period yet.</p>
        </div>
      ) : (
        <>
          {/* Score cards */}
          <div className="grid grid-cols-3 gap-3">
            <ScoreCard label="Mood" value={moodAvg} colorClass={scoreColor(moodAvg)} />
            <ScoreCard label="Stress" value={stressAvg} colorClass={scoreColor(stressAvg, true)} />
            <ScoreCard label="Energy" value={energyAvg} colorClass={scoreColor(energyAvg)} />
          </div>

          {/* Trend chart */}
          <div className="bg-white rounded-2xl p-4">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm font-medium text-[var(--color-primary)]">Trends Over Time</h3>
              <span className="text-[10px] text-[var(--color-primary-muted)]">{filteredNotes.length} entries</span>
            </div>

            {/* Metric filter */}
            <div className="flex gap-1 mb-3">
              {[
                { key: 'all' as const, label: 'All' },
                { key: 'mood' as const, label: 'Mood' },
                { key: 'stress' as const, label: 'Stress' },
                { key: 'energy' as const, label: 'Energy' },
              ].map((m) => (
                <button
                  key={m.key}
                  onClick={() => setActiveMetric(m.key)}
                  className={`px-2.5 py-0.5 text-[10px] rounded-full transition-colors ${
                    activeMetric === m.key
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {chartData.length > 1 ? (
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                  <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} width={25} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, fontSize: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  {(activeMetric === 'all' || activeMetric === 'mood') && (
                    <Line type="monotone" dataKey="Mood" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                  )}
                  {(activeMetric === 'all' || activeMetric === 'stress') && (
                    <Line type="monotone" dataKey="Stress" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                  )}
                  {(activeMetric === 'all' || activeMetric === 'energy') && (
                    <Line type="monotone" dataKey="Energy" stroke="#14b8a6" strokeWidth={2} dot={{ r: 3 }} />
                  )}
                  {activeMetric === 'all' && <Legend iconSize={8} wrapperStyle={{ fontSize: 10 }} />}
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[180px] flex items-center justify-center text-sm text-[var(--color-primary-muted)]">
                Need at least 2 entries to show trend
              </div>
            )}
          </div>

          {/* Category distribution */}
          {catData.length > 0 && (
            <div className="bg-white rounded-2xl p-4">
              <h3 className="text-sm font-medium text-[var(--color-primary)] mb-3">Category Breakdown</h3>
              <div className="flex gap-4">
                <div className="w-1/2">
                  <ResponsiveContainer width="100%" height={120}>
                    <BarChart data={catData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={50} />
                      <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
                        {catData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-1/2 flex flex-col justify-center gap-2">
                  {catData.map((c) => (
                    <div key={c.name} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                      <span className="text-xs text-gray-600">{c.name}</span>
                      <span className="text-xs font-medium text-gray-800 ml-auto">{c.value}</span>
                    </div>
                  ))}
                  <div className="text-[10px] text-gray-400 mt-1">
                    {filteredNotes.length} total entries
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Trend bars matching Figma */}
          <div className="bg-white rounded-2xl p-4">
            <h3 className="text-sm font-medium text-[var(--color-primary)] mb-3">Average Scores</h3>
            <div className="space-y-3">
              <TrendBar label="Mood" value={moodAvg} color="#10b981" bgColor="#d1fae5" />
              <TrendBar label="Stress" value={stressAvg} color="#f59e0b" bgColor="#fef3c7" />
              <TrendBar label="Energy" value={energyAvg} color="#14b8a6" bgColor="#ccfbf1" />
            </div>
          </div>

          {/* Recent AI insights */}
          {recentInsights.length > 0 && (
            <div className="bg-white rounded-2xl p-4">
              <h3 className="text-sm font-medium text-[var(--color-primary)] mb-3">Recent AI Insights</h3>
              <div className="space-y-3">
                {recentInsights.map((n: Note) => (
                  <div key={n.id} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-700 leading-relaxed">{n.analysis.summary}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {new Date(n.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function ScoreCard({ label, value, colorClass }: {
  label: string
  value: number | null
  colorClass: string
}) {
  return (
    <div className="bg-white rounded-2xl p-3 text-center">
      <p className="text-sm font-semibold text-[var(--color-primary)]">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${colorClass}`}>
        {value !== null ? value : '--'}
      </p>
      <p className="text-[10px] text-gray-400 mt-0.5">avg / 10</p>
    </div>
  )
}

function TrendBar({ label, value, color, bgColor }: {
  label: string
  value: number | null
  color: string
  bgColor: string
}) {
  const pct = value !== null ? Math.round((value / 10) * 100) : 0
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <p className="text-[11px] text-gray-600">{label}</p>
        <p className="text-[11px] font-medium" style={{ color }}>
          {value !== null ? `${value}/10` : '--'}
        </p>
      </div>
      <div className="h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: bgColor }}>
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
