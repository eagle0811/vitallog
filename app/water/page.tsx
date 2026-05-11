'use client';

import { useState, useEffect } from 'react';
import { WaterRecord } from '@/types';
import {
  getTodayWaterRecords,
  addWaterRecord,
  deleteWaterRecord,
  getTodayWaterTotal,
} from '@/lib/water';
import { DEFAULT_GOALS, WATER_PRESETS } from '@/lib/constants';
import PageTransition from '@/components/ui/PageTransition';
import { CardHeader } from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import WaterProgress from '@/components/water/WaterProgress';
import WaterChart from '@/components/water/WaterChart';
import { showToast } from '@/components/ui/Toast';
import { Droplets, Trash2 } from 'lucide-react';

export default function WaterPage() {
  const [todayRecords, setTodayRecords] = useState<WaterRecord[]>([]);
  const [todayTotal, setTodayTotal] = useState(0);

  const refresh = () => {
    setTodayRecords(getTodayWaterRecords());
    setTodayTotal(getTodayWaterTotal());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleQuickAdd = (amount: number) => {
    addWaterRecord(amount);
    refresh();
    showToast('success', `${amount}ml を記録しました`);
  };

  const handleDelete = (id: string) => {
    deleteWaterRecord(id);
    refresh();
    showToast('success', '記録を削除しました');
  };

  const goal = DEFAULT_GOALS.dailyWaterMl;

  return (
    <PageTransition>
      <div className="space-y-6">
        <CardHeader
          title="水分摂取"
          subtitle="1日の水分摂取量を記録"
        />

        <WaterProgress current={todayTotal} goal={goal} />

        <WaterChart goal={goal} />

        <div>
          <h3 className="mb-3 text-center text-sm font-semibold text-foreground">
            クイック追加
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {WATER_PRESETS.map((preset) => (
              <Button
                key={preset.amount}
                variant="ghost"
                onClick={() => handleQuickAdd(preset.amount)}
                className="flex-col gap-1 border border-border py-4"
              >
                <Droplets className="h-5 w-5 text-cyan-500" />
                <span className="text-xs">{preset.label}</span>
                <span className="text-xs text-muted">{preset.amount}ml</span>
              </Button>
            ))}
          </div>
        </div>

        {todayRecords.length > 0 && (
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              今日の記録
            </h3>
            <div className="space-y-2">
              {todayRecords.map((record) => (
                <div
                  key={record.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
                >
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-cyan-500" />
                    <span className="font-medium text-foreground">
                      {record.amount} ml
                    </span>
                    <span className="text-xs text-muted">
                      {new Date(record.createdAt).toLocaleTimeString('ja-JP', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDelete(record.id)}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-danger-light hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {todayRecords.length === 0 && todayTotal === 0 && (
          <EmptyState
            title="今日の水分記録がありません"
            description="ボタンをタップして水分を記録しましょう"
            icon={<Droplets className="h-8 w-8 text-cyan-500" />}
          />
        )}
      </div>
    </PageTransition>
  );
}
