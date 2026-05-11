import { WeightRecord } from '@/types';
import {
  getRecords,
  addRecord,
  updateRecord,
  deleteRecord,
  STORAGE_KEYS,
} from './storage';
import { generateId, getToday } from './date';

const KEY = STORAGE_KEYS.WEIGHT_RECORDS;

export function getWeightRecords(): WeightRecord[] {
  return getRecords<WeightRecord>(KEY).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function addWeightRecord(
  data: Omit<WeightRecord, 'id' | 'createdAt' | 'updatedAt'>
): WeightRecord[] {
  const now = new Date().toISOString();
  const record: WeightRecord = {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  return addRecord<WeightRecord>(KEY, record);
}

export function updateWeightRecord(
  id: string,
  data: Partial<WeightRecord>
): WeightRecord[] {
  return updateRecord<WeightRecord>(KEY, id, {
    ...data,
    updatedAt: new Date().toISOString(),
  });
}

export function deleteWeightRecord(id: string): WeightRecord[] {
  return deleteRecord<WeightRecord>(KEY, id);
}

export function getLatestWeight(): WeightRecord | null {
  const records = getWeightRecords();
  return records.length > 0 ? records[0] : null;
}

export function getTodayWeight(): WeightRecord | null {
  const today = getToday();
  const records = getWeightRecords();
  return records.find((r) => r.date === today) ?? null;
}

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(1));
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return '低体重';
  if (bmi < 25) return '普通体重';
  if (bmi < 30) return '肥満(1度)';
  if (bmi < 35) return '肥満(2度)';
  return '肥満(3度)';
}
