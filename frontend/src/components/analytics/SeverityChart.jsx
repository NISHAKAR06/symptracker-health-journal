import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatShortChartDate } from '../../utils/dateUtils';
import { getSeverityMeta } from '../../utils/severityUtils';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;
  if (point.average_severity === null || point.average_severity === undefined) {
    return null;
  }
  const meta = getSeverityMeta(Math.round(point.average_severity));

  return (
    <div className="rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-card-hover">
      <p className="text-xs font-semibold text-ink">
        {formatShortChartDate(point.date)}
      </p>
      <div className="mt-1.5 flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: meta.color }}
        />
        <span className="text-sm font-bold tabular-nums text-ink">
          {Number(point.average_severity).toFixed(2)} / 10
        </span>
      </div>
      <p className="mt-0.5 text-[11px] text-ink-muted">
        {meta.label} · {point.count} {point.count === 1 ? 'entry' : 'entries'}
      </p>
    </div>
  );
}

export function SeverityChart({
  data = [],
  height = 300,
  strokeColor = '#2563EB',
}) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 12, right: 16, left: -12, bottom: 4 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E7ECF2"
          />
          <XAxis
            dataKey="date"
            tickFormatter={formatShortChartDate}
            tick={{ fontSize: 11, fill: '#64748B' }}
            tickLine={false}
            axisLine={{ stroke: '#E7ECF2' }}
            minTickGap={24}
          />
          <YAxis
            domain={[1, 10]}
            ticks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
            tick={{ fontSize: 11, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="average_severity"
            name="Avg Severity"
            stroke={strokeColor}
            strokeWidth={2.5}
            connectNulls={false}
            dot={{ r: 4, fill: '#FFFFFF', stroke: strokeColor, strokeWidth: 2 }}
            activeDot={{ r: 6, fill: strokeColor, stroke: '#FFFFFF', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

