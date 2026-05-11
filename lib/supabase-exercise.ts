import { supabase, isSupabaseConfigured } from './supabase';
import { ExerciseRecord, ExerciseCategory } from '@/types';

export async function getExerciseRecordsFromDB(userId: string): Promise<ExerciseRecord[]> {
  if (!isSupabaseConfigured()) return [];

  const { data, error } = await supabase
    .from('exercise_records')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    console.error('Failed to fetch exercise records:', error);
    return [];
  }

  return (data || []).map((r) => ({
    id: r.id,
    date: r.date,
    category: r.category as ExerciseCategory,
    name: r.name,
    duration: r.duration,
    caloriesBurned: r.calories_burned || undefined,
    note: r.note || undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export async function addExerciseRecordToDB(
  userId: string,
  data: Omit<ExerciseRecord, 'id' | 'createdAt' | 'updatedAt'>
) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase.from('exercise_records').insert({
    user_id: userId,
    date: data.date,
    category: data.category,
    name: data.name,
    duration: data.duration,
    calories_burned: data.caloriesBurned || null,
    note: data.note || null,
  });

  if (error) console.error('Failed to add exercise record:', error);
  return error;
}

export async function deleteExerciseRecordFromDB(id: string) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase
    .from('exercise_records')
    .delete()
    .eq('id', id);

  if (error) console.error('Failed to delete exercise record:', error);
  return error;
}
