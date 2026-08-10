import { supabase } from '@/utils/supabase';
import type { CategoryRow, TransactionType } from '@/types/database';

export async function fetchCategories(): Promise<CategoryRow[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('id, user_id, name, type, is_custom, created_at')
    .order('name');

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function createCategory(input: {
  userId: string;
  name: string;
  type: TransactionType;
}): Promise<CategoryRow | null> {
  const { data, error } = await supabase
    .from('categories')
    .insert({
      user_id: input.userId,
      name: input.name,
      type: input.type,
      is_custom: true,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}
