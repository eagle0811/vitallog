export function validateWeight(weight: string): string | null {
  const num = Number(weight);
  if (!weight || isNaN(num)) return '体重を入力してください';
  if (num < 20 || num > 300) return '20〜300kgの範囲で入力してください';
  return null;
}

export function validateCalories(calories: string): string | null {
  const num = Number(calories);
  if (!calories || isNaN(num)) return 'カロリーを入力してください';
  if (num < 0 || num > 10000) return '0〜10000kcalの範囲で入力してください';
  return null;
}

export function validateDuration(duration: string): string | null {
  const num = Number(duration);
  if (!duration || isNaN(num)) return '時間を入力してください';
  if (num < 1 || num > 1440) return '1〜1440分の範囲で入力してください';
  return null;
}

export function validateRequired(value: string, fieldName: string): string | null {
  if (!value.trim()) return `${fieldName}を入力してください`;
  return null;
}

export function validateRange(
  value: string,
  min: number,
  max: number,
  unit: string
): string | null {
  const num = Number(value);
  if (isNaN(num)) return '数値を入力してください';
  if (num < min || num > max) return `${min}〜${max}${unit}の範囲で入力してください`;
  return null;
}
