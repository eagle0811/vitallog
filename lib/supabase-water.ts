import { supabase, isSupabaseConfigured } from './supabase';
import { WaterRecord } from '@/types';

export async function getWaterRecordsFromDB(userId: string): Promise<WaterRecord[]> {
  if (!isSupabaseConfigured()) return [];

  const { data, error } = await supabase
    .from('water_records')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to fetch water records:', error);
    return [];
  }

  return (data || []).map((r) => ({
    id: r.id,
    date: r.date,
    amount: r.amount,
    note: r.note || undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export async function addWaterRecordToDB(
  userId: string,
  date: string,
  amount: number,
  note?: string
) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase.from('water_records').insert({
    user_id: userId,
    date,
    amount,
    note: note || null,
  });

  if (error) console.error('Failed to add water record:', error);
  return error;
}

export async function deleteWaterRecordFromDB(id: string) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase
    .from('water_records')
    .delete()
    .eq('id', id);

  if (error) console.error('Failed to delete water record:', error);
  return error;
}
