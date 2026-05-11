import { WaterRecord } from '@/types';
import {
  getRecords,
  addRecord,
  updateRecord,
  deleteRecord,
  STORAGE_KEYS,
} from './storage';
import { generateId, getToday } from './date';

const KEY = STORAGE_KEYS.WATER_RECORDS;

export function getWaterRecords(): WaterRecord[] {
  return getRecords<WaterRecord>(KEY).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getTodayWaterRecords(): WaterRecord[] {
  const today = getToday();
  return getWaterRecords().filter((r) => r.date === today);
}

export function addWaterRecord(amount: number, note?: string): WaterRecord[] {
  const now = new Date().toISOString();
  const record: WaterRecord = {
    id: generateId(),
    date: getToday(),
    amount,
    note,
    createdAt: now,
    updatedAt: now,
  };
  return addRecord<WaterRecord>(KEY, record);
}

export function deleteWaterRecord(id: string): WaterRecord[] {
  return deleteRecord<WaterRecord>(KEY, id);
}

export function getTodayWaterTotal(): number {
  return getTodayWaterRecords().reduce((sum, r) => sum + r.amount, 0);
}

export function getWaterByDate(date: string): number {
  return getWaterRecords()
    .filter((r) => r.date === date)
    .reduce((sum, r) => sum + r.amount, 0);
}
