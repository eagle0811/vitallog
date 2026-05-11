import { supabase, isSupabaseConfigured } from './supabase';
import { SleepRecord, SleepQuality } from '@/types';

export async function getSleepRecordsFromDB(userId: string): Promise<SleepRecord[]> {
  if (!isSupabaseConfigured()) return [];

  const { data, error } = await supabase
    .from('sleep_records')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    console.error('Failed to fetch sleep records:', error);
    return [];
  }

  return (data || []).map((r) => ({
    id: r.id,
    date: r.date,
    bedtime: r.bedtime,
    wakeTime: r.wake_time,
    duration: r.duration,
    quality: r.quality as SleepQuality,
    note: r.note || undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export async function addSleepRecordToDB(
  userId: string,
  data: { date: string; bedtime: string; wakeTime: string; duration: number; quality: SleepQuality; note?: string }
) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase.from('sleep_records').insert({
    user_id: userId,
    date: data.date,
    bedtime: data.bedtime,
    wake_time: data.wakeTime,
    duration: data.duration,
    quality: data.quality,
    note: data.note || null,
  });

  if (error) console.error('Failed to add sleep record:', error);
  return error;
}

export async function deleteSleepRecordFromDB(id: string) {
  if (!isSupabaseConfigured()) return null;

  const { error } = await supabase
    .from('sleep_records')
    .delete()
    .eq('id', id);

  if (error) console.error('Failed to delete sleep record:', error);
  return error;
}
