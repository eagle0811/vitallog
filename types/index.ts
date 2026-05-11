// Base record type
export interface BaseRecord {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

// Weight tracking
export interface WeightRecord extends BaseRecord {
  weight: number; // kg
  bodyFat?: number; // percentage
  note?: string;
}

// Meal tracking
export type MealCategory = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface MealRecord extends BaseRecord {
  category: MealCategory;
  name: string;
  calories: number;
  protein?: number; // grams
  carbs?: number; // grams
  fat?: number; // grams
  note?: string;
}

// Exercise tracking
export type ExerciseCategory =
  | 'running'
  | 'walking'
  | 'cycling'
  | 'swimming'
  | 'strength'
  | 'yoga'
  | 'stretching'
  | 'other';

export interface ExerciseRecord extends BaseRecord {
  category: ExerciseCategory;
  name: string;
  duration: number; // minutes
  caloriesBurned?: number;
  note?: string;
}

// Sleep tracking
export type SleepQuality = 1 | 2 | 3 | 4 | 5;

export interface SleepRecord extends BaseRecord {
  bedtime: string; // HH:mm
  wakeTime: string; // HH:mm
  duration: number; // minutes
  quality: SleepQuality;
  note?: string;
}

// Water intake tracking
export interface WaterRecord extends BaseRecord {
  amount: number; // ml
  note?: string;
}

// User goals
export interface UserGoals {
  targetWeight?: number;
  dailyCalories?: number;
  weeklyExerciseMinutes?: number;
  dailySleepHours?: number;
  dailyWaterMl?: number;
}

// User profile
export interface UserProfile {
  name: string;
  height?: number; // cm
  birthDate?: string;
  goals: UserGoals;
}

// Daily summary for home page
export interface DailySummary {
  date: string;
  latestWeight?: number;
  totalCalories: number;
  totalExerciseMinutes: number;
  sleepDuration?: number;
  totalWaterMl: number;
}
