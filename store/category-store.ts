import { create } from 'zustand';

import { createCategory, fetchCategories } from '@/services/category-service';
import type { CategoryRow } from '@/types/database';

type CategoryState = {
  categories: CategoryRow[];
  isLoading: boolean;
  error: string | null;
  loadCategories: (userId: string) => Promise<void>;
  addCategory: (input: { userId: string; name: string; type: 'income' | 'expense' }) => Promise<CategoryRow | null>;
};

export const useCategoryStore = create<CategoryState>((set) => ({
  categories: [],
  isLoading: false,
  error: null,

  loadCategories: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const categories = await fetchCategories();
      set({ categories, isLoading: false });
    } catch {
      set({ error: 'No se pudieron cargar las categorías.', isLoading: false });
    }
  },

  addCategory: async ({ userId, name, type }) => {
    try {
      const category = await createCategory({ userId, name, type });
      if (category) {
        set((state) => ({ categories: [...state.categories, category] }));
      }
      return category;
    } catch {
      return null;
    }
  },
}));
