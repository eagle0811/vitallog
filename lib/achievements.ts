import { getWeightRecords } from './weight';
import { getMealRecords } from './meals';
import { getExerciseRecords, getExerciseStreak } from './exercise';
import { getSleepRecords } from './sleep';
import { getWaterRecords } from './water';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
}

export function getAchievements(): Achievement[] {
  const weightRecords = getWeightRecords();
  const mealRecords = getMealRecords();
  const exerciseRecords = getExerciseRecords();
  const sleepRecords = getSleepRecords();
  const waterRecords = getWaterRecords();
  const streak = getExerciseStreak();

  return [
    {
      id: 'first_weight',
      title: '最初の一歩',
      description: '体重を初めて記録した',
      icon: '🏁',
      earned: weightRecords.length >= 1,
    },
    {
      id: 'weight_10',
      title: '体重マスター',
      description: '体重を10回記録した',
      icon: '⚖️',
      earned: weightRecords.length >= 10,
    },
    {
      id: 'first_meal',
      title: '食事記録デビュー',
      description: '食事を初めて記録した',
      icon: '🍽️',
      earned: mealRecords.length >= 1,
    },
    {
      id: 'meal_30',
      title: 'グルメロガー',
      description: '食事を30回記録した',
      icon: '👨‍🍳',
      earned: mealRecords.length >= 30,
    },
    {
      id: 'first_exercise',
      title: '運動開始',
      description: '運動を初めて記録した',
      icon: '💪',
      earned: exerciseRecords.length >= 1,
    },
    {
      id: 'streak_3',
      title: '3日連続',
      description: '3日連続で運動した',
      icon: '🔥',
      earned: streak >= 3,
    },
    {
      id: 'streak_7',
      title: '1週間チャレンジ',
      description: '7日連続で運動した',
      icon: '⭐',
      earned: streak >= 7,
    },
    {
      id: 'first_sleep',
      title: '睡眠トラッカー',
      description: '睡眠を初めて記録した',
      icon: '😴',
      earned: sleepRecords.length >= 1,
    },
    {
      id: 'sleep_7',
      title: '快眠習慣',
      description: '睡眠を7回記録した',
      icon: '🌙',
      earned: sleepRecords.length >= 7,
    },
    {
      id: 'first_water',
      title: '水分補給',
      description: '水分を初めて記録した',
      icon: '💧',
      earned: waterRecords.length >= 1,
    },
    {
      id: 'all_categories',
      title: 'オールラウンダー',
      description: '全5カテゴリで記録した',
      icon: '🏆',
      earned:
        weightRecords.length > 0 &&
        mealRecords.length > 0 &&
        exerciseRecords.length > 0 &&
        sleepRecords.length > 0 &&
        waterRecords.length > 0,
    },
    {
      id: 'total_50',
      title: '50回記録達成',
      description: '合計50件の記録を達成',
      icon: '🎯',
      earned:
        weightRecords.length +
          mealRecords.length +
          exerciseRecords.length +
          sleepRecords.length +
          waterRecords.length >=
        50,
    },
  ];
}

export function getEarnedCount(): number {
  return getAchievements().filter((a) => a.earned).length;
}

export function getTotalCount(): number {
  return getAchievements().length;
}
