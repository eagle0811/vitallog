'use client';

import { WeightRecord } from '@/types';
import { formatDateShort } from '@/lib/date';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface BodyFatChartProps {
  records: WeightRecord[];
}

export default function BodyFatChart({ records }: BodyFatChartProps) {
  const recordsWithFat = records.filter((r) => r.bodyFat != null);
  if (recordsWithFat.length < 2) return null;

  const sortedRecords = [...recordsWithFat]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-30);

  const data = sortedRecords.map((r) => ({
    date: formatDateShort(r.date),
    bodyFat: r.bodyFat,
  }));

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        体脂肪率の推移
      </h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: 'var(--muted)' }}
            />
            <YAxis
              tick={{ fontSize: 11, fill: 'var(--muted)' }}
              unit="%"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            />
            <Area
              type="monotone"
              dataKey="bodyFat"
              stroke="var(--secondary)"
              fill="var(--secondary-light)"
              name="体脂肪率 (%)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
