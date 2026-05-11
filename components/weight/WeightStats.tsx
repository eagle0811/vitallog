'use client';

import { WeightRecord } from '@/types';
import { calculateBMI, getBMICategory } from '@/lib/weight';
import Card from '@/components/ui/Card';

interface WeightStatsProps {
  records: WeightRecord[];
  height?: number;
}

export default function WeightStats({ records, height }: WeightStatsProps) {
  if (records.length === 0) return null;

  const weights = records.map((r) => r.weight);
  const latest = weights[0];
  const min = Math.min(...weights);
  const max = Math.max(...weights);
  const avg = Number((weights.reduce((a, b) => a + b, 0) / weights.length).toFixed(1));

  const change = records.length >= 2 ? Number((weights[0] - weights[weights.length - 1]).toFixed(1)) : null;

  const bmi = height ? calculateBMI(latest, height) : null;
  const bmiCategory = bmi ? getBMICategory(bmi) : null;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Card>
        <p className="text-xs text-muted">最新</p>
        <p className="text-xl font-bold text-foreground">{latest} kg</p>
      </Card>
      <Card>
        <p className="text-xs text-muted">平均</p>
        <p className="text-xl font-bold text-foreground">{avg} kg</p>
      </Card>
      <Card>
        <p className="text-xs text-muted">最小 / 最大</p>
        <p className="text-xl font-bold text-foreground">
          {min} / {max}
        </p>
      </Card>
      <Card>
        <p className="text-xs text-muted">変化量</p>
        <p
          className={`text-xl font-bold ${
            change === null
              ? 'text-foreground'
              : change < 0
                ? 'text-primary'
                : change > 0
                  ? 'text-danger'
                  : 'text-foreground'
          }`}
        >
          {change !== null ? `${change > 0 ? '+' : ''}${change} kg` : '--'}
        </p>
      </Card>
      {bmi && (
        <Card className="col-span-2">
          <p className="text-xs text-muted">BMI</p>
          <p className="text-xl font-bold text-foreground">
            {bmi}{' '}
            <span className="text-sm font-normal text-muted">
              ({bmiCategory})
            </span>
          </p>
        </Card>
      )}
    </div>
  );
}
