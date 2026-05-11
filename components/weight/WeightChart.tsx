'use client';

import { WeightRecord } from '@/types';
import { formatDateShort } from '@/lib/date';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface WeightChartProps {
  records: WeightRecord[];
  goalWeight?: number;
}

export default function WeightChart({ records, goalWeight }: WeightChartProps) {
  const sortedRecords = [...records]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-30);

  const data = sortedRecords.map((r) => ({
    date: formatDateShort(r.date),
    weight: r.weight,
    bodyFat: r.bodyFat,
  }));

  if (data.length === 0) return null;

  const weights = data.map((d) => d.weight);
  const minWeight = Math.floor(Math.min(...weights) - 2);
  const maxWeight = Math.ceil(Math.max(...weights) + 2);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: 'var(--muted)' }}
          />
          <YAxis
            domain={[minWeight, maxWeight]}
            tick={{ fontSize: 12, fill: 'var(--muted)' }}
            unit=" kg"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="var(--primary)"
            strokeWidth={2}
            dot={{ fill: 'var(--primary)', r: 4 }}
            name="体重 (kg)"
          />
          {goalWeight && (
            <ReferenceLine
              y={goalWeight}
              stroke="var(--accent)"
              strokeDasharray="5 5"
              label={{
                value: `目標: ${goalWeight}kg`,
                fill: 'var(--accent)',
                fontSize: 12,
              }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
