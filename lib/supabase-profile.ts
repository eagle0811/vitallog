import { supabase, isSupabaseConfigured } from './supabase';
import { UserProfile, UserGoals } from '@/types';

export async function getProfileFromDB(userId: string): Promise<UserProfile | null> {
  if (!isSupabaseConfigured()) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  const { data: goals } = await supabase
    .from('user_goals')
    .select('*')
    .eq('id', userId)
    .single();

  if (!profile) return null;

  return {
    name: profile.name || '',
    height: profile.height ? Number(profile.height) : undefined,
    birthDate: profile.birth_date || undefined,
    goals: goals
      ? {
          targetWeight: goals.target_weight ? Number(goals.target_weight) : undefined,
          dailyCalories: goals.daily_calories || undefined,
          weeklyExerciseMinutes: goals.weekly_exercise_minutes || undefined,
          dailySleepHours: goals.daily_sleep_hours
            ? Number(goals.daily_sleep_hours)
            : undefined,
          dailyWaterMl: goals.daily_water_ml || undefined,
        }
      : {},
  };
}

export async function saveProfileToDB(userId: string, profile: UserProfile) {
  if (!isSupabaseConfigured()) return;

  await supabase.from('profiles').upsert({
    id: userId,
    name: profile.name,
    height: profile.height || null,
    updated_at: new Date().toISOString(),
  });

  await supabase.from('user_goals').upsert({
    id: userId,
    target_weight: profile.goals.targetWeight || null,
    daily_calories: profile.goals.dailyCalories || null,
    weekly_exercise_minutes: profile.goals.weeklyExerciseMinutes || null,
    daily_sleep_hours: profile.goals.dailySleepHours || null,
    daily_water_ml: profile.goals.dailyWaterMl || null,
    updated_at: new Date().toISOString(),
  });
}
