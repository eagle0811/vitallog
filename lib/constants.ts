import { ExerciseCategory, MealCategory } from '@/types';

export const APP_NAME = 'VitalLog';
export const APP_DESCRIPTION = 'あなたの健康を記録・管理するアプリ';

export const MEAL_CATEGORIES: Record<MealCategory, string> = {
  breakfast: '朝食',
  lunch: '昼食',
  dinner: '夕食',
  snack: '間食',
};

export const EXERCISE_CATEGORIES: Record<ExerciseCategory, string> = {
  running: 'ランニング',
  walking: 'ウォーキング',
  cycling: 'サイクリング',
  swimming: '水泳',
  strength: '筋トレ',
  yoga: 'ヨガ',
  stretching: 'ストレッチ',
  other: 'その他',
};

// Estimated calories burned per minute for each exercise type
export const EXERCISE_CALORIES_PER_MIN: Record<ExerciseCategory, number> = {
  running: 10,
  walking: 4,
  cycling: 8,
  swimming: 9,
  strength: 6,
  yoga: 3,
  stretching: 2,
  other: 5,
};

export const SLEEP_QUALITY_LABELS: Record<number, string> = {
  1: '悪い',
  2: 'やや悪い',
  3: '普通',
  4: '良い',
  5: 'とても良い',
};

export const WATER_PRESETS = [
  { label: 'コップ1杯', amount: 200 },
  { label: 'マグカップ', amount: 350 },
  { label: 'ペットボトル', amount: 500 },
  { label: '大ボトル', amount: 1000 },
];

export const DEFAULT_GOALS = {
  targetWeight: 65,
  dailyCalories: 2000,
  weeklyExerciseMinutes: 150,
  dailySleepHours: 7,
  dailyWaterMl: 2000,
};

export const NAV_ITEMS = [
  { href: '/', label: 'ホーム', icon: 'Home' },
  { href: '/weight', label: '体重', icon: 'Scale' },
  { href: '/meals', label: '食事', icon: 'UtensilsCrossed' },
  { href: '/exercise', label: '運動', icon: 'Dumbbell' },
  { href: '/sleep', label: '睡眠', icon: 'Moon' },
  { href: '/water', label: '水分', icon: 'Droplets' },
  { href: '/dashboard', label: 'ダッシュボード', icon: 'LayoutDashboard' },
] as const;
