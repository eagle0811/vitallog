'use client';

import { SleepRecord } from '@/types';
import { formatDateShort } from '@/lib/date';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface SleepChartProps {
  records: SleepRecord[];
  goalHours: number;
}

export default function SleepChart({ records, goalHours }: SleepChartProps) {
  const sortedRecords = [...records]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-14);

  if (sortedRecords.length < 2) return null;

  const data = sortedRecords.map((r) => ({
    date: formatDateShort(r.date),
    hours: Number((r.duration / 60).toFixed(1)),
    quality: r.quality,
  }));

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        睡眠時間の推移
      </h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: 'var(--muted)' }}
            />
            <YAxis
              tick={{ fontSize: 11, fill: 'var(--muted)' }}
              unit="h"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
              formatter={(value: number) => [`${value}時間`, '睡眠時間']}
            />
            <Bar
              dataKey="hours"
              fill="var(--secondary)"
              radius={[4, 4, 0, 0]}
              name="睡眠時間"
            />
            <ReferenceLine
              y={goalHours}
              stroke="var(--accent)"
              strokeDasharray="5 5"
              label={{
                value: `目標: ${goalHours}h`,
                fill: 'var(--accent)',
                fontSize: 11,
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
