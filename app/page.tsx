'use client';

import { getGreeting } from '@/lib/date';
import { Activity, Scale, UtensilsCrossed, Dumbbell, Moon, Droplets } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';
import SummaryCard from '@/components/dashboard/SummaryCard';

export default function Home() {
  const greeting = getGreeting();

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-primary-light p-3">
            <Activity className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{greeting}</h1>
            <p className="text-sm text-muted">
              今日の健康状態をチェックしましょう
            </p>
          </div>
        </div>

        {/* Daily Summary Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <SummaryCard
            icon={<Scale className="h-5 w-5 text-primary" />}
            label="体重"
            value="-- kg"
            subtext="未記録"
          />
          <SummaryCard
            icon={<UtensilsCrossed className="h-5 w-5 text-primary" />}
            label="カロリー"
            value="0 kcal"
            subtext="目標: 2000 kcal"
          />
          <SummaryCard
            icon={<Dumbbell className="h-5 w-5 text-primary" />}
            label="運動"
            value="0 分"
            subtext="未記録"
          />
          <SummaryCard
            icon={<Moon className="h-5 w-5 text-primary" />}
            label="睡眠"
            value="-- 時間"
            subtext="未記録"
          />
          <SummaryCard
            icon={<Droplets className="h-5 w-5 text-primary" />}
            label="水分"
            value="0 ml"
            subtext="目標: 2000 ml"
          />
        </div>
      </div>
    </PageTransition>
  );
}
