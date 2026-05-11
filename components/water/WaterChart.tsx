'use client';

import { getWeekDates, formatDateShort } from '@/lib/date';
import { getWaterByDate } from '@/lib/water';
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

interface WaterChartProps {
  goal: number;
}

export default function WaterChart({ goal }: WaterChartProps) {
  const weekDates = getWeekDates();
  const data = weekDates.map((date) => ({
    date: formatDateShort(date),
    amount: getWaterByDate(date),
  }));

  const hasData = data.some((d) => d.amount > 0);
  if (!hasData) return null;

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        今週の水分摂取
      </h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: 'var(--muted)' }}
            />
            <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} unit="ml" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            />
            <Bar
              dataKey="amount"
              fill="#06b6d4"
              radius={[4, 4, 0, 0]}
              name="水分 (ml)"
            />
            <ReferenceLine
              y={goal}
              stroke="var(--accent)"
              strokeDasharray="5 5"
              label={{
                value: `目標: ${goal}ml`,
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
