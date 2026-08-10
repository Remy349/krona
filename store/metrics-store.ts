import { create } from 'zustand';

import { fetchTransactions } from '@/services/transaction-service';
import type { TransactionRow } from '@/types/database';

export type CategoryMetric = {
  categoryId: string | null;
  name: string;
  amount: number;
};

export type MonthlyMetric = {
  month: string;
  income: number;
  expense: number;
};

type MetricsState = {
  isLoading: boolean;
  error: string | null;
  expensesByCategory: CategoryMetric[];
  monthlySeries: MonthlyMetric[];
  loadMetrics: (userId: string) => Promise<void>;
};

function monthKey(date: string): string {
  return date.slice(0, 7);
}

function monthLabel(month: string): string {
  const [year, num] = month.split('-');
  return `${num}/${year.slice(2)}`;
}

function buildMonthlySeries(transactions: TransactionRow[]): MonthlyMetric[] {
  const grouped = new Map<string, { income: number; expense: number }>();

  for (const transaction of transactions) {
    const key = monthKey(transaction.transaction_date);
    const current = grouped.get(key) ?? { income: 0, expense: 0 };

    if (transaction.type === 'income') {
      current.income += transaction.amount;
    } else {
      current.expense += transaction.amount;
    }

    grouped.set(key, current);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, totals]) => ({
      month: monthLabel(month),
      income: totals.income,
      expense: totals.expense,
    }));
}

function buildExpensesByCategory(transactions: TransactionRow[]): CategoryMetric[] {
  const grouped = new Map<string, CategoryMetric>();

  for (const transaction of transactions) {
    if (transaction.type !== 'expense') {
      continue;
    }

    const key = transaction.category_id ?? 'uncategorized';
    const current = grouped.get(key) ?? {
      categoryId: transaction.category_id,
      name: 'Sin categoría',
      amount: 0,
    };

    current.amount += transaction.amount;
    grouped.set(key, current);
  }

  return Array.from(grouped.values()).sort((a, b) => b.amount - a.amount);
}

export const useMetricsStore = create<MetricsState>((set) => ({
  isLoading: false,
  error: null,
  expensesByCategory: [],
  monthlySeries: [],

  loadMetrics: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const transactions = await fetchTransactions(userId);
      set({
        expensesByCategory: buildExpensesByCategory(transactions),
        monthlySeries: buildMonthlySeries(transactions),
        isLoading: false,
      });
    } catch {
      set({ error: 'No se pudieron cargar las métricas.', isLoading: false });
    }
  },
}));
