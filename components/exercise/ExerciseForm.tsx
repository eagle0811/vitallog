'use client';

import { useState, useEffect } from 'react';
import { ExerciseRecord, ExerciseCategory } from '@/types';
import { TextInput, NumberInput, TextAreaInput, SelectInput } from '@/components/ui/FormInput';
import DatePicker from '@/components/ui/DatePicker';
import Button from '@/components/ui/Button';
import { getToday } from '@/lib/date';
import { EXERCISE_CATEGORIES } from '@/lib/constants';
import { estimateCalories } from '@/lib/exercise';

interface ExerciseFormProps {
  onSubmit: (data: Omit<ExerciseRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: ExerciseRecord;
  onCancel?: () => void;
}

const categoryOptions = Object.entries(EXERCISE_CATEGORIES).map(([value, label]) => ({
  value,
  label,
}));

export default function ExerciseForm({ onSubmit, initialData, onCancel }: ExerciseFormProps) {
  const [date, setDate] = useState(initialData?.date ?? getToday());
  const [category, setCategory] = useState<ExerciseCategory>(initialData?.category ?? 'running');
  const [name, setName] = useState(initialData?.name ?? '');
  const [duration, setDuration] = useState(initialData?.duration?.toString() ?? '');
  const [caloriesBurned, setCaloriesBurned] = useState(initialData?.caloriesBurned?.toString() ?? '');
  const [note, setNote] = useState(initialData?.note ?? '');

  useEffect(() => {
    if (duration && !initialData) {
      const estimated = estimateCalories(category, Number(duration));
      setCaloriesBurned(estimated.toString());
    }
  }, [category, duration, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !duration) return;

    onSubmit({
      date,
      category,
      name,
      duration: Number(duration),
      caloriesBurned: caloriesBurned ? Number(caloriesBurned) : undefined,
      note: note || undefined,
    });

    if (!initialData) {
      setName('');
      setDuration('');
      setCaloriesBurned('');
      setNote('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <DatePicker label="日付" value={date} onChange={setDate} />
      <SelectInput
        label="種目"
        options={categoryOptions}
        value={category}
        onChange={(e) => setCategory(e.target.value as ExerciseCategory)}
      />
      <TextInput
        label="運動名"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="例: 朝のジョギング"
        required
      />
      <NumberInput
        label="時間"
        unit="分"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        placeholder="30"
        min="1"
        required
      />
      <NumberInput
        label="消費カロリー（自動推定）"
        unit="kcal"
        value={caloriesBurned}
        onChange={(e) => setCaloriesBurned(e.target.value)}
        placeholder="0"
        min="0"
      />
      <TextAreaInput
        label="メモ（任意）"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="メモ"
      />
      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          {initialData ? '更新' : '記録する'}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            キャンセル
          </Button>
        )}
      </div>
    </form>
  );
}
