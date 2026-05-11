import { supabase, isSupabaseConfigured } from './supabase';
import { WeightRecord } from '@/types';

export async function getWeightRecordsFromDB(userId: string): Promise<WeightRecord[]> {
  if (!isSupabaseConfigured()) return [];

  const { data, error } = await supabase
    .from('weight_records')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    console.error('Failed to fetch weight records:', error);
    return [];
  }

  return (data || []).map((r) => ({
    id: r.id,
    date: r.date,
    weight: Number(r.weight),
    bodyFat: r.body_fat ? Number(r.body_fat) : undefined,
    note: r.note || undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export async function addWeightRecordToDB(
  userId: string,
  data: Omit<WeightRecord, 'id' | 'createdAt' | 'updatedAt'>
) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase.from('weight_records').insert({
    user_id: userId,
    date: data.date,
    weight: data.weight,
    body_fat: data.bodyFat || null,
    note: data.note || null,
  });

  if (error) console.error('Failed to add weight record:', error);
  return error;
}

export async function updateWeightRecordInDB(
  id: string,
  data: Partial<WeightRecord>
) {
  if (!isSupabaseConfigured()) return null;

  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (data.weight !== undefined) updates.weight = data.weight;
  if (data.bodyFat !== undefined) updates.body_fat = data.bodyFat;
  if (data.note !== undefined) updates.note = data.note;
  if (data.date !== undefined) updates.date = data.date;

  const { error } = await supabase
    .from('weight_records')
    .update(updates)
    .eq('id', id);

  if (error) console.error('Failed to update weight record:', error);
  return error;
}

export async function deleteWeightRecordFromDB(id: string) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase
    .from('weight_records')
    .delete()
    .eq('id', id);

  if (error) console.error('Failed to delete weight record:', error);
  return error;
}
