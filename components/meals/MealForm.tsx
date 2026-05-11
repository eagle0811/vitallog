'use client';

import { useState } from 'react';
import { MealRecord, MealCategory } from '@/types';
import { TextInput, NumberInput, TextAreaInput, SelectInput } from '@/components/ui/FormInput';
import DatePicker from '@/components/ui/DatePicker';
import Button from '@/components/ui/Button';
import { getToday } from '@/lib/date';
import { MEAL_CATEGORIES } from '@/lib/constants';

interface MealFormProps {
  onSubmit: (data: Omit<MealRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: MealRecord;
  onCancel?: () => void;
}

const categoryOptions = Object.entries(MEAL_CATEGORIES).map(([value, label]) => ({
  value,
  label,
}));

export default function MealForm({ onSubmit, initialData, onCancel }: MealFormProps) {
  const [date, setDate] = useState(initialData?.date ?? getToday());
  const [category, setCategory] = useState<MealCategory>(initialData?.category ?? 'lunch');
  const [name, setName] = useState(initialData?.name ?? '');
  const [calories, setCalories] = useState(initialData?.calories?.toString() ?? '');
  const [protein, setProtein] = useState(initialData?.protein?.toString() ?? '');
  const [carbs, setCarbs] = useState(initialData?.carbs?.toString() ?? '');
  const [fat, setFat] = useState(initialData?.fat?.toString() ?? '');
  const [note, setNote] = useState(initialData?.note ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !calories) return;

    onSubmit({
      date,
      category,
      name,
      calories: Number(calories),
      protein: protein ? Number(protein) : undefined,
      carbs: carbs ? Number(carbs) : undefined,
      fat: fat ? Number(fat) : undefined,
      note: note || undefined,
    });

    if (!initialData) {
      setName('');
      setCalories('');
      setProtein('');
      setCarbs('');
      setFat('');
      setNote('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <DatePicker label="日付" value={date} onChange={setDate} />
      <SelectInput
        label="カテゴリ"
        options={categoryOptions}
        value={category}
        onChange={(e) => setCategory(e.target.value as MealCategory)}
      />
      <TextInput
        label="食事名"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="例: 鶏むね肉のサラダ"
        required
      />
      <NumberInput
        label="カロリー"
        unit="kcal"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        placeholder="500"
        min="0"
        required
      />
      <div className="grid grid-cols-3 gap-2">
        <NumberInput
          label="タンパク質"
          unit="g"
          value={protein}
          onChange={(e) => setProtein(e.target.value)}
          placeholder="0"
          min="0"
        />
        <NumberInput
          label="炭水化物"
          unit="g"
          value={carbs}
          onChange={(e) => setCarbs(e.target.value)}
          placeholder="0"
          min="0"
        />
        <NumberInput
          label="脂質"
          unit="g"
          value={fat}
          onChange={(e) => setFat(e.target.value)}
          placeholder="0"
          min="0"
        />
      </div>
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
