import { useMemo } from 'react';

import { useTransactionStore } from '@/store/transaction-store';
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
  net: number;
};

export type NetPoint = {
  date: string;
  label: string;
  net: number;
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
      net: totals.income - totals.expense,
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

function dateLabel(date: string): string {
  const [, month, day] = date.split('-');
  return `${day}/${month.slice(1)}`;
}

function buildNetSeries(transactions: TransactionRow[]): NetPoint[] {
  const sorted = [...transactions].sort((a, b) =>
    a.transaction_date.localeCompare(b.transaction_date),
  );

  let running = 0;

  return sorted.map((transaction) => {
    running += transaction.type === 'income' ? transaction.amount : -transaction.amount;
    return {
      date: transaction.transaction_date,
      label: dateLabel(transaction.transaction_date),
      net: running,
    };
  });
}

export function useMetrics() {
  const transactions = useTransactionStore((state) => state.transactions);

  return useMemo(
    () => ({
      expensesByCategory: buildExpensesByCategory(transactions),
      monthlySeries: buildMonthlySeries(transactions),
      netSeries: buildNetSeries(transactions),
    }),
    [transactions],
  );
}
