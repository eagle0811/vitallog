'use client';

import { getGreeting } from '@/lib/date';
import { Activity, Scale, UtensilsCrossed, Dumbbell, Moon, Droplets, Plus } from 'lucide-react';
import Link from 'next/link';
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
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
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

        {/* Quick Action Buttons */}
        <div>
          <h2 className="mb-3 text-lg font-semibold text-foreground">
            記録する
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {[
              { href: '/weight', label: '体重を記録', icon: Scale, color: 'text-emerald-500' },
              { href: '/meals', label: '食事を記録', icon: UtensilsCrossed, color: 'text-orange-500' },
              { href: '/exercise', label: '運動を記録', icon: Dumbbell, color: 'text-blue-500' },
              { href: '/sleep', label: '睡眠を記録', icon: Moon, color: 'text-indigo-500' },
              { href: '/water', label: '水分を記録', icon: Droplets, color: 'text-cyan-500' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary hover:shadow-md"
              >
                <item.icon className={`h-5 w-5 ${item.color}`} />
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
                <Plus className="ml-auto h-4 w-4 text-muted" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
