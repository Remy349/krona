import { PiggyBank, ShoppingBag, Shirt, Tv, Utensils, Zap, Wallet, HeartPulse } from 'lucide-react-native';

import type { Category, Transaction } from '@/types/finance';

export const categories: Category[] = [
  { id: 'food', name: 'Comida', icon: Utensils, color: '#34d399' },
  { id: 'clothing', name: 'Ropa', icon: Shirt, color: '#a78bfa' },
  { id: 'services', name: 'Servicios', icon: Zap, color: '#fbbf24' },
  { id: 'streaming', name: 'Streaming', icon: Tv, color: '#f472b6' },
  { id: 'savings', name: 'Ahorro', icon: PiggyBank, color: '#2dd4bf' },
  { id: 'shopping', name: 'Compras', icon: ShoppingBag, color: '#fb7185' },
  { id: 'health', name: 'Salud', icon: HeartPulse, color: '#f87171' },
  { id: 'other', name: 'Otros', icon: Wallet, color: '#94a3b8' },
];

export function getCategory(id: string): Category {
  return categories.find((category) => category.id === id) ?? categories[categories.length - 1];
}

export const mockTransactions: Transaction[] = [
  { id: '1', title: 'Salario mensual', amount: 25000, type: 'income', categoryId: 'savings', date: '2026-08-01' },
  { id: '2', title: 'Supermercado', amount: 1234.5, type: 'expense', categoryId: 'food', date: '2026-08-01' },
  { id: '3', title: 'Netflix', amount: 219, type: 'expense', categoryId: 'streaming', date: '2026-07-31' },
  { id: '4', title: 'Camisa nueva', amount: 899, type: 'expense', categoryId: 'clothing', date: '2026-07-29' },
  { id: '5', title: 'Luz', amount: 540, type: 'expense', categoryId: 'services', date: '2026-07-28' },
  { id: '6', title: 'Transferencia', amount: 3000, type: 'income', categoryId: 'other', date: '2026-07-25' },
];
