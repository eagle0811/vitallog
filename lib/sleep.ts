import { SleepRecord } from '@/types';
import {
  getRecords,
  addRecord,
  updateRecord,
  deleteRecord,
  STORAGE_KEYS,
} from './storage';
import { generateId, getToday, calculateDuration } from './date';

const KEY = STORAGE_KEYS.SLEEP_RECORDS;

export function getSleepRecords(): SleepRecord[] {
  return getRecords<SleepRecord>(KEY).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function addSleepRecord(
  data: Omit<SleepRecord, 'id' | 'createdAt' | 'updatedAt' | 'duration'>
): SleepRecord[] {
  const now = new Date().toISOString();
  const duration = calculateDuration(data.bedtime, data.wakeTime);
  const record: SleepRecord = {
    ...data,
    duration,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  return addRecord<SleepRecord>(KEY, record);
}

export function updateSleepRecord(
  id: string,
  data: Partial<SleepRecord>
): SleepRecord[] {
  const updates = { ...data };
  if (data.bedtime && data.wakeTime) {
    updates.duration = calculateDuration(data.bedtime, data.wakeTime);
  }
  return updateRecord<SleepRecord>(KEY, id, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

export function deleteSleepRecord(id: string): SleepRecord[] {
  return deleteRecord<SleepRecord>(KEY, id);
}

export function getLastNightSleep(): SleepRecord | null {
  const today = getToday();
  const records = getSleepRecords();
  return records.find((r) => r.date === today) ?? (records.length > 0 ? records[0] : null);
}

export function getAverageSleepDuration(days: number = 7): number {
  const records = getSleepRecords().slice(0, days);
  if (records.length === 0) return 0;
  return Math.round(
    records.reduce((sum, r) => sum + r.duration, 0) / records.length
  );
}

export function getAverageSleepQuality(days: number = 7): number {
  const records = getSleepRecords().slice(0, days);
  if (records.length === 0) return 0;
  return Number(
    (records.reduce((sum, r) => sum + r.quality, 0) / records.length).toFixed(1)
  );
}
