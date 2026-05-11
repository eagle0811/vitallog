'use client';

import { MealRecord } from '@/types';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';

interface NutritionChartProps {
  meals: MealRecord[];
}

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function NutritionChart({ meals }: NutritionChartProps) {
  const totals = meals.reduce(
    (acc, meal) => ({
      protein: acc.protein + (meal.protein || 0),
      carbs: acc.carbs + (meal.carbs || 0),
      fat: acc.fat + (meal.fat || 0),
    }),
    { protein: 0, carbs: 0, fat: 0 }
  );

  if (totals.protein === 0 && totals.carbs === 0 && totals.fat === 0) {
    return null;
  }

  const data = [
    { name: `タンパク質 ${totals.protein}g`, value: totals.protein },
    { name: `炭水化物 ${totals.carbs}g`, value: totals.carbs },
    { name: `脂質 ${totals.fat}g`, value: totals.fat },
  ].filter((d) => d.value > 0);

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        栄養バランス（PFC比率）
      </h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
