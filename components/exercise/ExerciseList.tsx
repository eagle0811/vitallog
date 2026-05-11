'use client';

import { ExerciseRecord } from '@/types';
import { EXERCISE_CATEGORIES } from '@/lib/constants';
import { formatDateDisplay, formatMinutesToHours } from '@/lib/date';
import { Pencil, Trash2 } from 'lucide-react';

interface ExerciseListProps {
  records: ExerciseRecord[];
  onEdit: (record: ExerciseRecord) => void;
  onDelete: (id: string) => void;
}

export default function ExerciseList({ records, onEdit, onDelete }: ExerciseListProps) {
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
              <span className="rounded-full bg-secondary-light px-2 py-0.5 text-xs font-medium text-secondary">
                {EXERCISE_CATEGORIES[record.category]}
              </span>
              <span className="font-medium text-foreground">{record.name}</span>
            </div>
            <div className="mt-1 flex items-center gap-3 text-xs text-muted">
              <span>{formatMinutesToHours(record.duration)}</span>
              {record.caloriesBurned && (
                <span>{record.caloriesBurned} kcal消費</span>
              )}
              <span>{formatDateDisplay(record.date)}</span>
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
