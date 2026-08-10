import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Currency } from '@/lib/currency';

type CurrencyState = {
  currency: Currency;
  isHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  setCurrency: (currency: Currency) => void;
  toggleCurrency: () => void;
};

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set, get) => ({
      currency: 'NIO',
      isHydrated: false,

      setHasHydrated: (value) => set({ isHydrated: value }),

      setCurrency: (currency) => set({ currency }),

      toggleCurrency: () =>
        set({ currency: get().currency === 'NIO' ? 'USD' : 'NIO' }),
    }),
    {
      name: 'krona-currency',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ currency: state.currency }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
