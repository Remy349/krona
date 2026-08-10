import { create } from 'zustand';

import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  type TransactionFilters,
} from '@/services/transaction-service';
import type { TransactionRow, TransactionType } from '@/types/database';

type TransactionState = {
  transactions: TransactionRow[];
  isLoading: boolean;
  error: string | null;
  loadTransactions: (userId: string, filters?: TransactionFilters) => Promise<void>;
  addTransaction: (input: {
    userId: string;
    categoryId: string | null;
    title: string;
    amount: number;
    type: TransactionType;
    transactionDate: string;
    note?: string | null;
  }) => Promise<boolean>;
  removeTransaction: (transactionId: string) => Promise<boolean>;
};

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  isLoading: false,
  error: null,

  loadTransactions: async (userId, filters = {}) => {
    set({ isLoading: true, error: null });
    try {
      const transactions = await fetchTransactions(userId, filters);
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

  removeTransaction: async (transactionId) => {
    try {
      await deleteTransaction(transactionId);
      set((state) => ({
        transactions: state.transactions.filter(
          (transaction) => transaction.id !== transactionId,
        ),
      }));
      return true;
    } catch {
      return false;
    }
  },
}));
