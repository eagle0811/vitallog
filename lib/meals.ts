import { MealRecord } from '@/types';
import {
  getRecords,
  addRecord,
  updateRecord,
  deleteRecord,
  STORAGE_KEYS,
} from './storage';
import { generateId, getToday } from './date';

const KEY = STORAGE_KEYS.MEAL_RECORDS;

export function getMealRecords(): MealRecord[] {
  return getRecords<MealRecord>(KEY).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getTodayMeals(): MealRecord[] {
  const today = getToday();
  return getMealRecords().filter((r) => r.date === today);
}

export function getMealsByDate(date: string): MealRecord[] {
  return getMealRecords().filter((r) => r.date === date);
}

export function addMealRecord(
  data: Omit<MealRecord, 'id' | 'createdAt' | 'updatedAt'>
): MealRecord[] {
  const now = new Date().toISOString();
  const record: MealRecord = {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  return addRecord<MealRecord>(KEY, record);
}

export function updateMealRecord(
  id: string,
  data: Partial<MealRecord>
): MealRecord[] {
  return updateRecord<MealRecord>(KEY, id, {
    ...data,
    updatedAt: new Date().toISOString(),
  });
}

export function deleteMealRecord(id: string): MealRecord[] {
  return deleteRecord<MealRecord>(KEY, id);
}

export function getTodayCalories(): number {
  return getTodayMeals().reduce((sum, m) => sum + m.calories, 0);
}

export function getCaloriesByDate(date: string): number {
  return getMealsByDate(date).reduce((sum, m) => sum + m.calories, 0);
}
