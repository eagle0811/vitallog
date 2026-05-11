'use client';

import { useState, useEffect } from 'react';
import { MealRecord } from '@/types';
import {
  getTodayMeals,
  addMealRecord,
  updateMealRecord,
  deleteMealRecord,
  getTodayCalories,
  getMealRecords,
} from '@/lib/meals';
import { DEFAULT_GOALS } from '@/lib/constants';
import PageTransition from '@/components/ui/PageTransition';
import { CardHeader } from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import MealForm from '@/components/meals/MealForm';
import MealList from '@/components/meals/MealList';
import CalorieProgress from '@/components/meals/CalorieProgress';
import CalorieChart from '@/components/meals/CalorieChart';
import NutritionChart from '@/components/meals/NutritionChart';
import { showToast } from '@/components/ui/Toast';
import { UtensilsCrossed, Plus } from 'lucide-react';

export default function MealsPage() {
  const [todayMeals, setTodayMeals] = useState<MealRecord[]>([]);
  const [todayCalories, setTodayCalories] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<MealRecord | null>(null);
  const calorieGoal = DEFAULT_GOALS.dailyCalories;

  const refresh = () => {
    setTodayMeals(getTodayMeals());
    setTodayCalories(getTodayCalories());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleAdd = (data: Omit<MealRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    addMealRecord(data);
    refresh();
    setIsModalOpen(false);
    showToast('success', '食事を記録しました');
  };

  const handleEdit = (data: Omit<MealRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingRecord) return;
    updateMealRecord(editingRecord.id, data);
    refresh();
    setEditingRecord(null);
    showToast('success', '記録を更新しました');
  };

  const handleDelete = (id: string) => {
    if (!confirm('この記録を削除しますか？')) return;
    deleteMealRecord(id);
    refresh();
    showToast('success', '記録を削除しました');
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <CardHeader
          title="食事記録"
          subtitle="毎日の食事とカロリーを管理"
          action={
            <Button onClick={() => setIsModalOpen(true)} size="sm">
              <Plus className="h-4 w-4" />
              記録
            </Button>
          }
        />

        {getMealRecords().length === 0 ? (
          <EmptyState
            title="食事記録がありません"
            description="最初の食事を記録してみましょう"
            icon={<UtensilsCrossed className="h-8 w-8 text-primary" />}
            action={
              <Button onClick={() => setIsModalOpen(true)}>
                食事を記録する
              </Button>
            }
          />
        ) : (
          <>
            <CalorieProgress current={todayCalories} goal={calorieGoal} />
            <CalorieChart goal={calorieGoal} />
            <NutritionChart meals={todayMeals} />
            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                今日の食事
              </h3>
              <MealList
                records={todayMeals}
                onEdit={setEditingRecord}
                onDelete={handleDelete}
              />
              {todayMeals.length === 0 && (
                <p className="py-4 text-center text-sm text-muted">
                  今日の食事はまだ記録されていません
                </p>
              )}
            </div>
          </>
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="食事を記録"
        >
          <MealForm onSubmit={handleAdd} onCancel={() => setIsModalOpen(false)} />
        </Modal>

        <Modal
          isOpen={!!editingRecord}
          onClose={() => setEditingRecord(null)}
          title="食事を編集"
        >
          {editingRecord && (
            <MealForm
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
