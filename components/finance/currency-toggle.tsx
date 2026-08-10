import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui';
import type { Currency } from '@/lib/currency';

export type CurrencyToggleProps = {
  currency: Currency;
  onChange: (currency: Currency) => void;
};

const OPTIONS: { value: Currency; label: string }[] = [
  { value: 'NIO', label: 'C$' },
  { value: 'USD', label: '$' },
];

export function CurrencyToggle({ currency, onChange }: CurrencyToggleProps) {
  return (
    <View className="flex-row rounded-2xl bg-slate-900 p-1">
      {OPTIONS.map((option) => {
        const isActive = currency === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            className={`rounded-xl px-4 py-1.5 ${
              isActive ? 'bg-emerald-500' : 'bg-transparent'
            }`}>
            <AppText
              variant="bodyBold"
              className={isActive ? 'text-slate-950' : 'text-slate-400'}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
