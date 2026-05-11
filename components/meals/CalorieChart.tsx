'use client';

import { getWeekDates, formatDateShort } from '@/lib/date';
import { getCaloriesByDate } from '@/lib/meals';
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

interface CalorieChartProps {
  goal: number;
}

export default function CalorieChart({ goal }: CalorieChartProps) {
  const weekDates = getWeekDates();
  const data = weekDates.map((date) => ({
    date: formatDateShort(date),
    calories: getCaloriesByDate(date),
  }));

  const hasData = data.some((d) => d.calories > 0);
  if (!hasData) return null;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: 'var(--muted)' }}
          />
          <YAxis tick={{ fontSize: 12, fill: 'var(--muted)' }} unit=" kcal" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
          />
          <Bar
            dataKey="calories"
            fill="var(--primary)"
            radius={[4, 4, 0, 0]}
            name="カロリー"
          />
          <ReferenceLine
            y={goal}
            stroke="var(--accent)"
            strokeDasharray="5 5"
            label={{
              value: `目標: ${goal}`,
              fill: 'var(--accent)',
              fontSize: 12,
            }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
