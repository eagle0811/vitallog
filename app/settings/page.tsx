'use client';

import { useState, useEffect } from 'react';
import { UserProfile, UserGoals } from '@/types';
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '@/lib/storage';
import { DEFAULT_GOALS } from '@/lib/constants';
import { TextInput, NumberInput } from '@/components/ui/FormInput';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { CardHeader } from '@/components/ui/Card';
import PageTransition from '@/components/ui/PageTransition';
import { showToast } from '@/components/ui/Toast';
import { downloadExport, importData } from '@/lib/export';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { Download, Upload, Trash2 } from 'lucide-react';
import { useRef } from 'react';
import { STORAGE_KEYS, removeStorageItem } from '@/lib/storage';

export default function SettingsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [name, setName] = useState('');
  const [height, setHeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [dailyCalories, setDailyCalories] = useState('');
  const [weeklyExercise, setWeeklyExercise] = useState('');
  const [dailySleep, setDailySleep] = useState('');
  const [dailyWater, setDailyWater] = useState('');

  useEffect(() => {
    const profile = getStorageItem<UserProfile>(STORAGE_KEYS.USER_PROFILE);
    const goals = getStorageItem<UserGoals>(STORAGE_KEYS.USER_GOALS);

    if (profile) {
      setName(profile.name || '');
      setHeight(profile.height?.toString() || '');
    }

    const g = goals || DEFAULT_GOALS;
    setTargetWeight(g.targetWeight?.toString() || '');
    setDailyCalories(g.dailyCalories?.toString() || '');
    setWeeklyExercise(g.weeklyExerciseMinutes?.toString() || '');
    setDailySleep(g.dailySleepHours?.toString() || '');
    setDailyWater(g.dailyWaterMl?.toString() || '');
  }, []);

  const handleSave = () => {
    const profile: UserProfile = {
      name,
      height: height ? Number(height) : undefined,
      goals: {
        targetWeight: targetWeight ? Number(targetWeight) : undefined,
        dailyCalories: dailyCalories ? Number(dailyCalories) : undefined,
        weeklyExerciseMinutes: weeklyExercise ? Number(weeklyExercise) : undefined,
        dailySleepHours: dailySleep ? Number(dailySleep) : undefined,
        dailyWaterMl: dailyWater ? Number(dailyWater) : undefined,
      },
    };

    setStorageItem(STORAGE_KEYS.USER_PROFILE, profile);
    setStorageItem(STORAGE_KEYS.USER_GOALS, profile.goals);
    showToast('success', '設定を保存しました');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const success = importData(text);
      if (success) {
        showToast('success', 'データをインポートしました');
        window.location.reload();
      } else {
        showToast('error', 'インポートに失敗しました');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    const dataKeys = [
      STORAGE_KEYS.WEIGHT_RECORDS,
      STORAGE_KEYS.MEAL_RECORDS,
      STORAGE_KEYS.EXERCISE_RECORDS,
      STORAGE_KEYS.SLEEP_RECORDS,
      STORAGE_KEYS.WATER_RECORDS,
    ];
    dataKeys.forEach(removeStorageItem);
    showToast('success', 'すべての記録データを削除しました');
    setShowResetConfirm(false);
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <CardHeader title="設定" subtitle="プロフィールと目標を設定" />

        <Card>
          <h3 className="mb-4 font-semibold text-foreground">プロフィール</h3>
          <div className="space-y-4">
            <TextInput
              label="名前"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="名前を入力"
            />
            <NumberInput
              label="身長"
              unit="cm"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="170"
              min="100"
              max="250"
            />
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 font-semibold text-foreground">目標設定</h3>
          <div className="space-y-4">
            <NumberInput
              label="目標体重"
              unit="kg"
              value={targetWeight}
              onChange={(e) => setTargetWeight(e.target.value)}
              placeholder="65"
              step="0.1"
            />
            <NumberInput
              label="1日の目標カロリー"
              unit="kcal"
              value={dailyCalories}
              onChange={(e) => setDailyCalories(e.target.value)}
              placeholder="2000"
            />
            <NumberInput
              label="週間運動目標"
              unit="分"
              value={weeklyExercise}
              onChange={(e) => setWeeklyExercise(e.target.value)}
              placeholder="150"
            />
            <NumberInput
              label="1日の目標睡眠時間"
              unit="時間"
              value={dailySleep}
              onChange={(e) => setDailySleep(e.target.value)}
              placeholder="7"
            />
            <NumberInput
              label="1日の目標水分量"
              unit="ml"
              value={dailyWater}
              onChange={(e) => setDailyWater(e.target.value)}
              placeholder="2000"
            />
          </div>
        </Card>

        <Button onClick={handleSave} size="lg" className="w-full">
          設定を保存
        </Button>

        <Card>
          <h3 className="mb-4 font-semibold text-foreground">データ管理</h3>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                downloadExport();
                showToast('success', 'データをエクスポートしました');
              }}
              className="flex-1"
            >
              <Download className="h-4 w-4" />
              エクスポート
            </Button>
            <Button
              variant="ghost"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 border border-border"
            >
              <Upload className="h-4 w-4" />
              インポート
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImport}
            />
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <Button
              variant="danger"
              onClick={() => setShowResetConfirm(true)}
              className="w-full"
            >
              <Trash2 className="h-4 w-4" />
              すべての記録データを削除
            </Button>
          </div>
        </Card>

        <Card>
          <div className="text-center text-xs text-muted">
            <p className="font-medium">VitalLog v1.0.0</p>
            <p className="mt-1">Next.js + TypeScript + Tailwind CSS</p>
            <p className="mt-1">データは{' '}
              <span className="font-medium">localStorage</span> または{' '}
              <span className="font-medium">Supabase</span> に保存されます
            </p>
          </div>
        </Card>

        <ConfirmDialog
          isOpen={showResetConfirm}
          title="データの全削除"
          message="すべての記録データ（体重・食事・運動・睡眠・水分）を削除します。この操作は元に戻せません。"
          confirmLabel="削除する"
          onConfirm={handleReset}
          onCancel={() => setShowResetConfirm(false)}
        />
      </div>
    </PageTransition>
  );
}
