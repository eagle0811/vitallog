'use client';

import { useState, useEffect } from 'react';
import {
  calculateHealthScore,
  getHealthScoreLabel,
  getFormattedSummary,
} from '@/lib/dashboard';
import PageTransition from '@/components/ui/PageTransition';
import { CardHeader } from '@/components/ui/Card';
import Card from '@/components/ui/Card';
import HealthScore from '@/components/dashboard/HealthScore';
import AchievementList from '@/components/dashboard/AchievementList';
import WeeklyOverview from '@/components/dashboard/WeeklyOverview';
import { getAchievements, Achievement } from '@/lib/achievements';
import { Scale, UtensilsCrossed, Dumbbell, Moon, Droplets } from 'lucide-react';

export default function DashboardPage() {
  const [score, setScore] = useState(0);
  const [scoreLabel, setScoreLabel] = useState('');
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [summary, setSummary] = useState({
    weight: '-- kg',
    calories: '0 kcal',
    exercise: '0分',
    sleep: '-- 時間',
    water: '0 ml',
  });

  useEffect(() => {
    const healthScore = calculateHealthScore();
    setScore(healthScore);
    setScoreLabel(getHealthScoreLabel(healthScore));
    setSummary(getFormattedSummary());
    setAchievements(getAchievements());
  }, []);

  const metrics = [
    { icon: Scale, label: '体重', value: summary.weight, color: 'text-emerald-500' },
    { icon: UtensilsCrossed, label: 'カロリー', value: summary.calories, color: 'text-orange-500' },
    { icon: Dumbbell, label: '運動', value: summary.exercise, color: 'text-blue-500' },
    { icon: Moon, label: '睡眠', value: summary.sleep, color: 'text-indigo-500' },
    { icon: Droplets, label: '水分', value: summary.water, color: 'text-cyan-500' },
  ];

  return (
    <PageTransition>
      <div className="space-y-6">
        <CardHeader
          title="ダッシュボード"
          subtitle="今日の健康サマリー"
        />

        <div className="flex justify-center">
          <HealthScore score={score} label={scoreLabel} />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {metrics.map((metric) => (
            <Card key={metric.label}>
              <div className="flex items-center gap-2">
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
                <span className="text-xs text-muted">{metric.label}</span>
              </div>
              <p className="mt-1 text-lg font-bold text-foreground">
                {metric.value}
              </p>
            </Card>
          ))}
        </div>

        <WeeklyOverview />

        <AchievementList achievements={achievements} />
      </div>
    </PageTransition>
  );
}
