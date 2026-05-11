import { getLatestWeight } from './weight';
import { getTodayCalories } from './meals';
import { getTodayExerciseMinutes, getWeeklyExerciseMinutes } from './exercise';
import { getLastNightSleep, getAverageSleepQuality } from './sleep';
import { getTodayWaterTotal } from './water';
import { DEFAULT_GOALS } from './constants';
import { DailySummary } from '@/types';
import { getToday, formatMinutesToHours } from './date';

export function getDailySummary(): DailySummary {
  const latestWeight = getLatestWeight();
  const lastSleep = getLastNightSleep();

  return {
    date: getToday(),
    latestWeight: latestWeight?.weight,
    totalCalories: getTodayCalories(),
    totalExerciseMinutes: getTodayExerciseMinutes(),
    sleepDuration: lastSleep?.duration,
    totalWaterMl: getTodayWaterTotal(),
  };
}

export function calculateHealthScore(): number {
  let score = 0;
  let factors = 0;

  // Calorie score (0-25)
  const calories = getTodayCalories();
  const calorieGoal = DEFAULT_GOALS.dailyCalories;
  if (calories > 0) {
    const ratio = calories / calorieGoal;
    if (ratio >= 0.8 && ratio <= 1.2) score += 25;
    else if (ratio >= 0.6 && ratio <= 1.4) score += 15;
    else score += 5;
    factors++;
  }

  // Exercise score (0-25)
  const weeklyMinutes = getWeeklyExerciseMinutes();
  const exerciseGoal = DEFAULT_GOALS.weeklyExerciseMinutes;
  if (weeklyMinutes > 0) {
    const ratio = weeklyMinutes / exerciseGoal;
    if (ratio >= 1) score += 25;
    else if (ratio >= 0.5) score += 15;
    else score += 5;
    factors++;
  }

  // Sleep score (0-25)
  const sleepQuality = getAverageSleepQuality();
  if (sleepQuality > 0) {
    score += Math.round((sleepQuality / 5) * 25);
    factors++;
  }

  // Water score (0-25)
  const waterTotal = getTodayWaterTotal();
  const waterGoal = DEFAULT_GOALS.dailyWaterMl;
  if (waterTotal > 0) {
    const ratio = waterTotal / waterGoal;
    if (ratio >= 1) score += 25;
    else score += Math.round(ratio * 25);
    factors++;
  }

  if (factors === 0) return 0;
  return Math.round((score / (factors * 25)) * 100);
}

export function getHealthScoreLabel(score: number): string {
  if (score >= 80) return '素晴らしい';
  if (score >= 60) return '良好';
  if (score >= 40) return '普通';
  if (score >= 20) return 'もう少し';
  return '記録を始めましょう';
}

export function getFormattedSummary(): {
  weight: string;
  calories: string;
  exercise: string;
  sleep: string;
  water: string;
} {
  const summary = getDailySummary();
  return {
    weight: summary.latestWeight ? `${summary.latestWeight} kg` : '-- kg',
    calories: `${summary.totalCalories} kcal`,
    exercise: formatMinutesToHours(summary.totalExerciseMinutes) || '0分',
    sleep: summary.sleepDuration
      ? formatMinutesToHours(summary.sleepDuration)
      : '-- 時間',
    water: `${summary.totalWaterMl} ml`,
  };
}
