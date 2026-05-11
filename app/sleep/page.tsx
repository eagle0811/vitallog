'use client';

import { useState, useEffect } from 'react';
import { SleepRecord } from '@/types';
import {
  getSleepRecords,
  addSleepRecord,
  updateSleepRecord,
  deleteSleepRecord,
  getAverageSleepDuration,
  getAverageSleepQuality,
} from '@/lib/sleep';
import { formatMinutesToHours } from '@/lib/date';
import { DEFAULT_GOALS } from '@/lib/constants';
import PageTransition from '@/components/ui/PageTransition';
import Card from '@/components/ui/Card';
import { CardHeader } from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import SleepForm from '@/components/sleep/SleepForm';
import SleepList from '@/components/sleep/SleepList';
import SleepChart from '@/components/sleep/SleepChart';
import { showToast } from '@/components/ui/Toast';
import { Moon, Plus, Clock, Star } from 'lucide-react';

export default function SleepPage() {
  const [records, setRecords] = useState<SleepRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<SleepRecord | null>(null);
  const [avgDuration, setAvgDuration] = useState(0);
  const [avgQuality, setAvgQuality] = useState(0);

  const refresh = () => {
    setRecords(getSleepRecords());
    setAvgDuration(getAverageSleepDuration());
    setAvgQuality(getAverageSleepQuality());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleAdd = (data: Omit<SleepRecord, 'id' | 'createdAt' | 'updatedAt' | 'duration'>) => {
    addSleepRecord(data);
    refresh();
    setIsModalOpen(false);
    showToast('success', '睡眠を記録しました');
  };

  const handleEdit = (data: Omit<SleepRecord, 'id' | 'createdAt' | 'updatedAt' | 'duration'>) => {
    if (!editingRecord) return;
    updateSleepRecord(editingRecord.id, { ...data });
    refresh();
    setEditingRecord(null);
    showToast('success', '記録を更新しました');
  };

  const handleDelete = (id: string) => {
    if (!confirm('この記録を削除しますか？')) return;
    deleteSleepRecord(id);
    refresh();
    showToast('success', '記録を削除しました');
  };

  const goalHours = DEFAULT_GOALS.dailySleepHours;
  const latestDuration = records.length > 0 ? records[0].duration : 0;

  return (
    <PageTransition>
      <div className="space-y-6">
        <CardHeader
          title="睡眠記録"
          subtitle="睡眠の質と時間を記録"
          action={
            <Button onClick={() => setIsModalOpen(true)} size="sm">
              <Plus className="h-4 w-4" />
              記録
            </Button>
          }
        />

        {records.length === 0 ? (
          <EmptyState
            title="睡眠記録がありません"
            description="昨晩の睡眠を記録してみましょう"
            icon={<Moon className="h-8 w-8 text-primary" />}
            action={
              <Button onClick={() => setIsModalOpen(true)}>
                睡眠を記録する
              </Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              <Card>
                <div className="flex items-center gap-2">
                  <Moon className="h-4 w-4 text-indigo-500" />
                  <span className="text-xs text-muted">昨晩</span>
                </div>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {formatMinutesToHours(latestDuration)}
                </p>
              </Card>
              <Card>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted">平均(7日)</span>
                </div>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {formatMinutesToHours(avgDuration)}
                </p>
              </Card>
              <Card>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-accent" />
                  <span className="text-xs text-muted">質(7日)</span>
                </div>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {avgQuality} / 5
                </p>
              </Card>
            </div>

            <SleepChart records={records} goalHours={goalHours} />

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted">目標睡眠時間</span>
                <span className="font-bold text-foreground">
                  {formatMinutesToHours(latestDuration)} / {goalHours}時間
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                  style={{
                    width: `${Math.min((latestDuration / (goalHours * 60)) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                記録履歴
              </h3>
              <SleepList
                records={records.slice(0, 20)}
                onEdit={setEditingRecord}
                onDelete={handleDelete}
              />
            </div>
          </>
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="睡眠を記録"
        >
          <SleepForm onSubmit={handleAdd} onCancel={() => setIsModalOpen(false)} />
        </Modal>

        <Modal
          isOpen={!!editingRecord}
          onClose={() => setEditingRecord(null)}
          title="睡眠を編集"
        >
          {editingRecord && (
            <SleepForm
              onSubmit={handleEdit}
              initialData={editingRecord}
              onCancel={() => setEditingRecord(null)}
            />
          )}
        </Modal>
      </div>
    </PageTransition>
  );
}
