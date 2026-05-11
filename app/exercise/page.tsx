'use client';

import { useState, useEffect } from 'react';
import { ExerciseRecord } from '@/types';
import {
  getExerciseRecords,
  addExerciseRecord,
  updateExerciseRecord,
  deleteExerciseRecord,
  getTodayExerciseMinutes,
  getWeeklyExerciseMinutes,
  getExerciseStreak,
} from '@/lib/exercise';
import { DEFAULT_GOALS } from '@/lib/constants';
import { formatMinutesToHours } from '@/lib/date';
import PageTransition from '@/components/ui/PageTransition';
import Card from '@/components/ui/Card';
import { CardHeader } from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import ExerciseForm from '@/components/exercise/ExerciseForm';
import ExerciseList from '@/components/exercise/ExerciseList';
import ExerciseChart from '@/components/exercise/ExerciseChart';
import { showToast } from '@/components/ui/Toast';
import { Dumbbell, Plus, Flame, Timer, Zap } from 'lucide-react';

export default function ExercisePage() {
  const [records, setRecords] = useState<ExerciseRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ExerciseRecord | null>(null);
  const [todayMinutes, setTodayMinutes] = useState(0);
  const [weeklyMinutes, setWeeklyMinutes] = useState(0);
  const [streak, setStreak] = useState(0);

  const refresh = () => {
    setRecords(getExerciseRecords());
    setTodayMinutes(getTodayExerciseMinutes());
    setWeeklyMinutes(getWeeklyExerciseMinutes());
    setStreak(getExerciseStreak());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleAdd = (data: Omit<ExerciseRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    addExerciseRecord(data);
    refresh();
    setIsModalOpen(false);
    showToast('success', '運動を記録しました');
  };

  const handleEdit = (data: Omit<ExerciseRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingRecord) return;
    updateExerciseRecord(editingRecord.id, data);
    refresh();
    setEditingRecord(null);
    showToast('success', '記録を更新しました');
  };

  const handleDelete = (id: string) => {
    if (!confirm('この記録を削除しますか？')) return;
    deleteExerciseRecord(id);
    refresh();
    showToast('success', '記録を削除しました');
  };

  const weeklyGoal = DEFAULT_GOALS.weeklyExerciseMinutes;
  const weeklyPercent = Math.min((weeklyMinutes / weeklyGoal) * 100, 100);

  return (
    <PageTransition>
      <div className="space-y-6">
        <CardHeader
          title="運動記録"
          subtitle="日々の運動を記録して目標を達成"
          action={
            <Button onClick={() => setIsModalOpen(true)} size="sm">
              <Plus className="h-4 w-4" />
              記録
            </Button>
          }
        />

        {records.length === 0 ? (
          <EmptyState
            title="運動記録がありません"
            description="最初の運動を記録してみましょう"
            icon={<Dumbbell className="h-8 w-8 text-primary" />}
            action={
              <Button onClick={() => setIsModalOpen(true)}>
                運動を記録する
              </Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              <Card>
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted">今日</span>
                </div>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {formatMinutesToHours(todayMinutes)}
                </p>
              </Card>
              <Card>
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-accent" />
                  <span className="text-xs text-muted">今週</span>
                </div>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {formatMinutesToHours(weeklyMinutes)}
                </p>
              </Card>
              <Card>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-secondary" />
                  <span className="text-xs text-muted">連続</span>
                </div>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {streak}日
                </p>
              </Card>
            </div>

            <ExerciseChart />

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted">週間目標</span>
                <span className="font-bold text-foreground">
                  {weeklyMinutes} / {weeklyGoal} 分
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-500"
                  style={{ width: `${weeklyPercent}%` }}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                記録履歴
              </h3>
              <ExerciseList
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
          title="運動を記録"
        >
          <ExerciseForm onSubmit={handleAdd} onCancel={() => setIsModalOpen(false)} />
        </Modal>

        <Modal
          isOpen={!!editingRecord}
          onClose={() => setEditingRecord(null)}
          title="運動を編集"
        >
          {editingRecord && (
            <ExerciseForm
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
