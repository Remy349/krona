import { View } from 'react-native';

import { AppText, IconBadge } from '@/components/ui';
import { getCategoryStyle } from '@/lib/categories';
import type { Currency } from '@/lib/currency';
import { formatCurrency } from '@/lib/format';
import type { TransactionRow as TransactionRowType } from '@/types/database';

export type TransactionRowProps = {
  transaction: TransactionRowType;
  currency: Currency;
  categoryName: string | null;
};

export function TransactionRow({
  transaction,
  currency,
  categoryName,
}: TransactionRowProps) {
  const { icon, color } = getCategoryStyle(categoryName);
  const isIncome = transaction.type === 'income';

  return (
    <View className="flex-row items-center gap-3 rounded-2xl bg-slate-900 p-3">
      <IconBadge icon={icon} color={color} backgroundColor="bg-slate-800" />
      <View className="flex-1 gap-0.5">
        <AppText variant="bodyMedium" className="text-white">
          {transaction.title}
        </AppText>
        <AppText variant="body" className="text-sm text-slate-500">
          {categoryName ?? 'Sin categoría'}
        </AppText>
      </View>
      <AppText variant="bodyBold" className={isIncome ? 'text-emerald-400' : 'text-rose-400'}>
        {isIncome ? '+' : '-'}
        {formatCurrency(transaction.amount, currency, transaction.type)}
      </AppText>
    </View>
  );
}
