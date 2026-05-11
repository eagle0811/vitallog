'use client';

import { getWeekDates, formatDateShort } from '@/lib/date';
import { getCaloriesByDate } from '@/lib/meals';
import { getExerciseRecords } from '@/lib/exercise';
import { getWaterByDate } from '@/lib/water';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export default function WeeklyOverview() {
  const weekDates = getWeekDates();
  const exerciseRecords = getExerciseRecords();

  const data = weekDates.map((date) => {
    const dayExercise = exerciseRecords
      .filter((r) => r.date === date)
      .reduce((sum, r) => sum + r.duration, 0);

    return {
      date: formatDateShort(date),
      カロリー: Math.round(getCaloriesByDate(date) / 10),
      運動: dayExercise,
      水分: Math.round(getWaterByDate(date) / 100),
    };
  });

  const hasData = data.some(
    (d) => d.カロリー > 0 || d.運動 > 0 || d.水分 > 0
  );
  if (!hasData) return null;

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        週間オーバービュー
      </h3>
      <p className="mb-2 text-xs text-muted">
        カロリー(×10kcal) / 運動(分) / 水分(×100ml)
      </p>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: 'var(--muted)' }}
            />
            <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="カロリー" fill="#f59e0b" radius={[2, 2, 0, 0]} />
            <Bar dataKey="運動" fill="#6366f1" radius={[2, 2, 0, 0]} />
            <Bar dataKey="水分" fill="#06b6d4" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
