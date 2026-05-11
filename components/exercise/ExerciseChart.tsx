'use client';

import { getWeekDates, formatDateShort } from '@/lib/date';
import { getExerciseRecords } from '@/lib/exercise';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function ExerciseChart() {
  const weekDates = getWeekDates();
  const allRecords = getExerciseRecords();

  const data = weekDates.map((date) => {
    const dayRecords = allRecords.filter((r) => r.date === date);
    const minutes = dayRecords.reduce((sum, r) => sum + r.duration, 0);
    const calories = dayRecords.reduce(
      (sum, r) => sum + (r.caloriesBurned || 0),
      0
    );
    return {
      date: formatDateShort(date),
      minutes,
      calories,
    };
  });

  const hasData = data.some((d) => d.minutes > 0);
  if (!hasData) return null;

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        今週の運動時間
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
              unit="分"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            />
            <Bar
              dataKey="minutes"
              fill="var(--secondary)"
              radius={[4, 4, 0, 0]}
              name="運動時間 (分)"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
