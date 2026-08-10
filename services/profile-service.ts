import { supabase } from '@/utils/supabase';
import type { Profile } from '@/types/database';

export async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, created_at, updated_at')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function updateProfileFullName(
  userId: string,
  fullName: string,
): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .update({ full_name: fullName })
    .eq('id', userId)
    .select('id, full_name, created_at, updated_at')
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}
