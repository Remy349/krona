import { Pressable, View } from 'react-native';

import { AppText, IconBadge } from '@/components/ui';
import { getCategory } from '@/data/mock';
import { formatCurrency } from '@/lib/format';
import type { Transaction } from '@/types/finance';

export type TransactionRowProps = {
  transaction: Transaction;
};

export function TransactionRow({ transaction }: TransactionRowProps) {
  const category = getCategory(transaction.categoryId);
  const isIncome = transaction.type === 'income';

  return (
    <Pressable className="flex-row items-center gap-3 rounded-2xl bg-slate-900 p-3 active:opacity-80">
      <IconBadge icon={category.icon} color={category.color} backgroundColor="bg-slate-800" />
      <View className="flex-1 gap-0.5">
        <AppText variant="bodyMedium" className="text-white">
          {transaction.title}
        </AppText>
        <AppText variant="body" className="text-sm text-slate-500">
          {category.name}
        </AppText>
      </View>
      <AppText variant="bodyBold" className={isIncome ? 'text-emerald-400' : 'text-rose-400'}>
        {isIncome ? '+' : '-'}
        {formatCurrency(transaction.amount)}
      </AppText>
    </Pressable>
  );
}
