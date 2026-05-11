'use client';

import { getToday } from '@/lib/date';

interface DatePickerProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
  max?: string;
  min?: string;
}

export default function DatePicker({
  label,
  value,
  onChange,
  max,
  min,
}: DatePickerProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        max={max ?? getToday()}
        min={min}
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
      />
    </div>
  );
}
