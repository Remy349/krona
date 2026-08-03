import type { LucideIcon } from 'lucide-react-native';

export type TransactionType = 'income' | 'expense';

export type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
};

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string;
};
