const isBrowser = typeof window !== 'undefined';

export function getStorageItem<T>(key: string): T | null {
  if (!isBrowser) return null;
  try {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : null;
  } catch {
    return null;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error(`Failed to save ${key} to localStorage`);
  }
}

export function removeStorageItem(key: string): void {
  if (!isBrowser) return;
  localStorage.removeItem(key);
}

// Storage keys
export const STORAGE_KEYS = {
  WEIGHT_RECORDS: 'vitallog_weight',
  MEAL_RECORDS: 'vitallog_meals',
  EXERCISE_RECORDS: 'vitallog_exercise',
  SLEEP_RECORDS: 'vitallog_sleep',
  WATER_RECORDS: 'vitallog_water',
  USER_PROFILE: 'vitallog_profile',
  USER_GOALS: 'vitallog_goals',
  THEME: 'vitallog_theme',
} as const;

// Generic CRUD operations for records
export function getRecords<T>(key: string): T[] {
  return getStorageItem<T[]>(key) ?? [];
}

export function addRecord<T>(key: string, record: T): T[] {
  const records = getRecords<T>(key);
  records.push(record);
  setStorageItem(key, records);
  return records;
}

export function updateRecord<T extends { id: string }>(
  key: string,
  id: string,
  updates: Partial<T>
): T[] {
  const records = getRecords<T>(key);
  const index = records.findIndex((r) => r.id === id);
  if (index !== -1) {
    records[index] = { ...records[index], ...updates };
    setStorageItem(key, records);
  }
  return records;
}

export function deleteRecord<T extends { id: string }>(
  key: string,
  id: string
): T[] {
  const records = getRecords<T>(key).filter((r) => r.id !== id);
  setStorageItem(key, records);
  return records;
}
