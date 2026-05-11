'use client';

import { SleepRecord } from '@/types';
import { formatDateDisplay, formatMinutesToHours } from '@/lib/date';
import { SLEEP_QUALITY_LABELS } from '@/lib/constants';
import { Pencil, Trash2 } from 'lucide-react';

interface SleepListProps {
  records: SleepRecord[];
  onEdit: (record: SleepRecord) => void;
  onDelete: (id: string) => void;
}

export default function SleepList({ records, onEdit, onDelete }: SleepListProps) {
  if (records.length === 0) return null;

  return (
    <div className="space-y-2">
      {records.map((record) => (
        <div
          key={record.id}
          className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-foreground">
                {formatMinutesToHours(record.duration)}
              </span>
              <span className="rounded-full bg-secondary-light px-2 py-0.5 text-xs font-medium text-secondary">
                {SLEEP_QUALITY_LABELS[record.quality]}
              </span>
            </div>
            <div className="mt-1 text-xs text-muted">
              <span>
                {record.bedtime} → {record.wakeTime}
              </span>
              <span className="ml-2">{formatDateDisplay(record.date)}</span>
            </div>
            {record.note && (
              <p className="mt-1 text-xs text-muted">{record.note}</p>
            )}
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => onEdit(record)}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-border hover:text-foreground"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(record.id)}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-danger-light hover:text-danger"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
