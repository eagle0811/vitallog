import { ExerciseRecord } from '@/types';
import {
  getRecords,
  addRecord,
  updateRecord,
  deleteRecord,
  STORAGE_KEYS,
} from './storage';
import { generateId, getToday, getWeekDates } from './date';
import { EXERCISE_CALORIES_PER_MIN } from './constants';
import { ExerciseCategory } from '@/types';

const KEY = STORAGE_KEYS.EXERCISE_RECORDS;

export function getExerciseRecords(): ExerciseRecord[] {
  return getRecords<ExerciseRecord>(KEY).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getTodayExercises(): ExerciseRecord[] {
  const today = getToday();
  return getExerciseRecords().filter((r) => r.date === today);
}

export function addExerciseRecord(
  data: Omit<ExerciseRecord, 'id' | 'createdAt' | 'updatedAt'>
): ExerciseRecord[] {
  const now = new Date().toISOString();
  const record: ExerciseRecord = {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  return addRecord<ExerciseRecord>(KEY, record);
}

export function updateExerciseRecord(
  id: string,
  data: Partial<ExerciseRecord>
): ExerciseRecord[] {
  return updateRecord<ExerciseRecord>(KEY, id, {
    ...data,
    updatedAt: new Date().toISOString(),
  });
}

export function deleteExerciseRecord(id: string): ExerciseRecord[] {
  return deleteRecord<ExerciseRecord>(KEY, id);
}

export function estimateCalories(
  category: ExerciseCategory,
  durationMinutes: number
): number {
  return Math.round(EXERCISE_CALORIES_PER_MIN[category] * durationMinutes);
}

export function getTodayExerciseMinutes(): number {
  return getTodayExercises().reduce((sum, r) => sum + r.duration, 0);
}

export function getWeeklyExerciseMinutes(): number {
  const weekDates = getWeekDates();
  const records = getExerciseRecords();
  return records
    .filter((r) => weekDates.includes(r.date))
    .reduce((sum, r) => sum + r.duration, 0);
}

export function getExerciseStreak(): number {
  const records = getExerciseRecords();
  if (records.length === 0) return 0;

  const uniqueDates = [...new Set(records.map((r) => r.date))].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  let streak = 0;
  const today = new Date();

  for (let i = 0; i < uniqueDates.length; i++) {
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    const expectedStr = expected.toISOString().split('T')[0];

    if (uniqueDates.includes(expectedStr)) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
