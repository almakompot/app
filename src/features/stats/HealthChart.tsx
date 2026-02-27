import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import type { TimelinePoint } from '../../types/stats'

const metricColors: Record<string, string> = {
  stress: '#ef4444',
  mood: '#10b981',
  alertness: '#3b82f6',
  energy: '#f59e0b',
}

interface Props {
  data: TimelinePoint[]
  metric: string
}

export function HealthChart({ data, metric }: Props) {
  const color = metricColors[metric] || '#4f46e5'

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 10 }}
          tickFormatter={(d: string) => {
            const date = new Date(d)
            return `${date.getMonth() + 1}/${date.getDate()}`
          }}
          interval="preserveStartEnd"
        />
        <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 8 }}
          labelFormatter={(d) => new Date(String(d)).toLocaleDateString()}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
          name={metric.charAt(0).toUpperCase() + metric.slice(1)}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
