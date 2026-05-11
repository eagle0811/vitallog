'use client';

import { WeightRecord } from '@/types';
import { formatDateDisplay } from '@/lib/date';
import { Pencil, Trash2 } from 'lucide-react';

interface WeightListProps {
  records: WeightRecord[];
  onEdit: (record: WeightRecord) => void;
  onDelete: (id: string) => void;
}

export default function WeightList({ records, onEdit, onDelete }: WeightListProps) {
  if (records.length === 0) return null;

  return (
    <div className="space-y-2">
      {records.map((record) => (
        <div
          key={record.id}
          className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
        >
          <div className="flex-1">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-foreground">
                {record.weight} kg
              </span>
              {record.bodyFat && (
                <span className="text-sm text-muted">
                  体脂肪 {record.bodyFat}%
                </span>
              )}
            </div>
            <p className="text-xs text-muted">{formatDateDisplay(record.date)}</p>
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
