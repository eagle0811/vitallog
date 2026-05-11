import { STORAGE_KEYS, getStorageItem, setStorageItem } from './storage';

interface ExportData {
  version: 1;
  exportedAt: string;
  data: Record<string, unknown>;
}

export function exportAllData(): string {
  const data: Record<string, unknown> = {};

  Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
    const value = getStorageItem(storageKey);
    if (value !== null) {
      data[key] = value;
    }
  });

  const exportData: ExportData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };

  return JSON.stringify(exportData, null, 2);
}

export function downloadExport(): void {
  const json = exportAllData();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vitallog-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importData(jsonString: string): boolean {
  try {
    const importData = JSON.parse(jsonString) as ExportData;

    if (importData.version !== 1 || !importData.data) {
      return false;
    }

    Object.entries(importData.data).forEach(([key, value]) => {
      const storageKey = STORAGE_KEYS[key as keyof typeof STORAGE_KEYS];
      if (storageKey) {
        setStorageItem(storageKey, value);
      }
    });

    return true;
  } catch {
    return false;
  }
}
