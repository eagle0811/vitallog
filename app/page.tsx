'use client';

import { getGreeting } from '@/lib/date';
import { Activity } from 'lucide-react';
import PageTransition from '@/components/ui/PageTransition';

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
      </div>
    </PageTransition>
  );
}
