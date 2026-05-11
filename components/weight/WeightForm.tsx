'use client';

import { useState } from 'react';
import { WeightRecord } from '@/types';
import { NumberInput, TextAreaInput } from '@/components/ui/FormInput';
import DatePicker from '@/components/ui/DatePicker';
import Button from '@/components/ui/Button';
import { getToday } from '@/lib/date';

interface WeightFormProps {
  onSubmit: (data: Omit<WeightRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: WeightRecord;
  onCancel?: () => void;
}

export default function WeightForm({ onSubmit, initialData, onCancel }: WeightFormProps) {
  const [date, setDate] = useState(initialData?.date ?? getToday());
  const [weight, setWeight] = useState(initialData?.weight?.toString() ?? '');
  const [bodyFat, setBodyFat] = useState(initialData?.bodyFat?.toString() ?? '');
  const [note, setNote] = useState(initialData?.note ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weight || isNaN(Number(weight))) return;

    onSubmit({
      date,
      weight: Number(weight),
      bodyFat: bodyFat ? Number(bodyFat) : undefined,
      note: note || undefined,
    });

    if (!initialData) {
      setWeight('');
      setBodyFat('');
      setNote('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <DatePicker label="日付" value={date} onChange={setDate} />
      <NumberInput
        label="体重"
        unit="kg"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        placeholder="65.0"
        step="0.1"
        min="20"
        max="300"
        required
      />
      <NumberInput
        label="体脂肪率（任意）"
        unit="%"
        value={bodyFat}
        onChange={(e) => setBodyFat(e.target.value)}
        placeholder="20.0"
        step="0.1"
        min="1"
        max="60"
      />
      <TextAreaInput
        label="メモ（任意）"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="体調や気づきなど"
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
