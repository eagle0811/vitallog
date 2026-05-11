import { supabase, isSupabaseConfigured } from './supabase';
import { MealRecord, MealCategory } from '@/types';

export async function getMealRecordsFromDB(userId: string): Promise<MealRecord[]> {
  if (!isSupabaseConfigured()) return [];

  const { data, error } = await supabase
    .from('meal_records')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    console.error('Failed to fetch meal records:', error);
    return [];
  }

  return (data || []).map((r) => ({
    id: r.id,
    date: r.date,
    category: r.category as MealCategory,
    name: r.name,
    calories: r.calories,
    protein: r.protein ? Number(r.protein) : undefined,
    carbs: r.carbs ? Number(r.carbs) : undefined,
    fat: r.fat ? Number(r.fat) : undefined,
    note: r.note || undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export async function addMealRecordToDB(
  userId: string,
  data: Omit<MealRecord, 'id' | 'createdAt' | 'updatedAt'>
) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase.from('meal_records').insert({
    user_id: userId,
    date: data.date,
    category: data.category,
    name: data.name,
    calories: data.calories,
    protein: data.protein || null,
    carbs: data.carbs || null,
    fat: data.fat || null,
    note: data.note || null,
  });

  if (error) console.error('Failed to add meal record:', error);
  return error;
}

export async function updateMealRecordInDB(
  id: string,
  data: Partial<MealRecord>
) {
  if (!isSupabaseConfigured()) return null;

  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (data.name !== undefined) updates.name = data.name;
  if (data.category !== undefined) updates.category = data.category;
  if (data.calories !== undefined) updates.calories = data.calories;
  if (data.protein !== undefined) updates.protein = data.protein;
  if (data.carbs !== undefined) updates.carbs = data.carbs;
  if (data.fat !== undefined) updates.fat = data.fat;
  if (data.note !== undefined) updates.note = data.note;
  if (data.date !== undefined) updates.date = data.date;

  const { error } = await supabase
    .from('meal_records')
    .update(updates)
    .eq('id', id);

  if (error) console.error('Failed to update meal record:', error);
  return error;
}

export async function deleteMealRecordFromDB(id: string) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase
    .from('meal_records')
    .delete()
    .eq('id', id);

  if (error) console.error('Failed to delete meal record:', error);
  return error;
}
