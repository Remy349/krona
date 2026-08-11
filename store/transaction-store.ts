import { create } from 'zustand';

import {
  createTransaction,
  fetchTransactions,
} from '@/services/transaction-service';
import type { TransactionRow, TransactionType } from '@/types/database';

type TransactionState = {
  transactions: TransactionRow[];
  isLoading: boolean;
  error: string | null;
  loadTransactions: (userId: string) => Promise<void>;
  addTransaction: (input: {
    userId: string;
    categoryId: string | null;
    title: string;
    amount: number;
    type: TransactionType;
    transactionDate: string;
    note?: string | null;
  }) => Promise<boolean>;
};

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: [],
  isLoading: false,
  error: null,

  loadTransactions: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const transactions = await fetchTransactions(userId);
      set({ transactions, isLoading: false });
    } catch {
      set({ error: 'No se pudieron cargar las transacciones.', isLoading: false });
    }
  },

  addTransaction: async (input) => {
    try {
      const transaction = await createTransaction(input);
      if (transaction) {
        set((state) => ({
          transactions: [transaction, ...state.transactions],
        }));
      }
      return true;
    } catch {
      return false;
    }
  },
}));
