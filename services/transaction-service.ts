import { supabase } from '@/utils/supabase';
import type { TransactionRow, TransactionType } from '@/types/database';

export type TransactionFilters = {
  type?: TransactionType | null;
  from?: string | null;
  to?: string | null;
  search?: string | null;
};

export async function fetchTransactions(
  userId: string,
  filters: TransactionFilters = {},
): Promise<TransactionRow[]> {
  let query = supabase
    .from('transactions')
    .select(
      'id, user_id, category_id, title, amount, type, transaction_date, note, created_at',
    )
    .eq('user_id', userId)
    .order('transaction_date', { ascending: false })
    .order('created_at', { ascending: false });

  if (filters.type) {
    query = query.eq('type', filters.type);
  }

  if (filters.from) {
    query = query.gte('transaction_date', filters.from);
  }

  if (filters.to) {
    query = query.lte('transaction_date', filters.to);
  }

  if (filters.search) {
    query = query.ilike('title', `%${filters.search}%`);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function createTransaction(input: {
  userId: string;
  categoryId: string | null;
  title: string;
  amount: number;
  type: TransactionType;
  transactionDate: string;
  note?: string | null;
}): Promise<TransactionRow | null> {
  const { data, error } = await supabase
    .from('transactions')
    .insert({
      user_id: input.userId,
      category_id: input.categoryId,
      title: input.title,
      amount: input.amount,
      type: input.type,
      transaction_date: input.transactionDate,
      note: input.note ?? null,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function updateTransaction(
  transactionId: string,
  changes: Partial<{
    categoryId: string | null;
    title: string;
    amount: number;
    type: TransactionType;
    transactionDate: string;
    note: string | null;
  }>,
): Promise<TransactionRow | null> {
  const { data, error } = await supabase
    .from('transactions')
    .update({
      ...(changes.categoryId !== undefined ? { category_id: changes.categoryId } : {}),
      ...(changes.title !== undefined ? { title: changes.title } : {}),
      ...(changes.amount !== undefined ? { amount: changes.amount } : {}),
      ...(changes.type !== undefined ? { type: changes.type } : {}),
      ...(changes.transactionDate !== undefined
        ? { transaction_date: changes.transactionDate }
        : {}),
      ...(changes.note !== undefined ? { note: changes.note } : {}),
    })
    .eq('id', transactionId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function deleteTransaction(transactionId: string): Promise<void> {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', transactionId);

  if (error) {
    throw error;
  }
}
