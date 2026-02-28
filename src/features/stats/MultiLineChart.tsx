import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

interface DataPoint {
  date: string
  mood: number | null
  stressLevel: number | null
  energy: number | null
}

interface Props {
  data: DataPoint[]
}

const lines = [
  { key: 'mood', label: 'Sleep', color: '#f60000' },
  { key: 'stressLevel', label: 'Stress', color: '#ffd400' },
  { key: 'energy', label: 'Energy', color: '#099c95' },
] as const

export function MultiLineChart({ data }: Props) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 9 }}
            tickFormatter={(d: string) => {
              const date = new Date(d)
              return `${date.getMonth() + 1}/${date.getDate()}`
            }}
            interval="preserveStartEnd"
          />
          <YAxis domain={[0, 10]} tick={{ fontSize: 9 }} />
          <Tooltip
            contentStyle={{ fontSize: 11, borderRadius: 8 }}
            labelFormatter={(d) => new Date(String(d)).toLocaleDateString()}
          />
          {lines.map((l) => (
            <Line
              key={l.key}
              type="monotone"
              dataKey={l.key}
              stroke={l.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3 }}
              name={l.label}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-2">
        {lines.map((l) => (
          <div key={l.key} className="flex items-center gap-1">
            <div className="w-3 h-[3px] rounded-full" style={{ backgroundColor: l.color }} />
            <span className="text-[10px] text-[var(--color-primary)]">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
