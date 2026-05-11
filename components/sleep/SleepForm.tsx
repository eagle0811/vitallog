'use client';

import { useState } from 'react';
import { SleepRecord, SleepQuality } from '@/types';
import { TextAreaInput } from '@/components/ui/FormInput';
import DatePicker from '@/components/ui/DatePicker';
import Button from '@/components/ui/Button';
import { getToday } from '@/lib/date';
import { SLEEP_QUALITY_LABELS } from '@/lib/constants';

interface SleepFormProps {
  onSubmit: (data: Omit<SleepRecord, 'id' | 'createdAt' | 'updatedAt' | 'duration'>) => void;
  initialData?: SleepRecord;
  onCancel?: () => void;
}

export default function SleepForm({ onSubmit, initialData, onCancel }: SleepFormProps) {
  const [date, setDate] = useState(initialData?.date ?? getToday());
  const [bedtime, setBedtime] = useState(initialData?.bedtime ?? '23:00');
  const [wakeTime, setWakeTime] = useState(initialData?.wakeTime ?? '07:00');
  const [quality, setQuality] = useState<SleepQuality>(initialData?.quality ?? 3);
  const [note, setNote] = useState(initialData?.note ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      date,
      bedtime,
      wakeTime,
      quality,
      note: note || undefined,
    });

    if (!initialData) {
      setNote('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <DatePicker label="日付" value={date} onChange={setDate} />
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-foreground">就寝時間</label>
          <input
            type="time"
            value={bedtime}
            onChange={(e) => setBedtime(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-foreground">起床時間</label>
          <input
            type="time"
            value={wakeTime}
            onChange={(e) => setWakeTime(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-foreground">睡眠の質</label>
        <div className="flex gap-2">
          {([1, 2, 3, 4, 5] as SleepQuality[]).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuality(q)}
              className={`flex-1 rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                quality === q
                  ? 'border-primary bg-primary-light text-primary'
                  : 'border-border text-muted hover:border-primary/50'
              }`}
            >
              {SLEEP_QUALITY_LABELS[q]}
            </button>
          ))}
        </div>
      </div>
      <TextAreaInput
        label="メモ（任意）"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="夢の内容や睡眠環境など"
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
