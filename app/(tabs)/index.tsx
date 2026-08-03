import { FlashList } from '@shopify/flash-list';
import { Plus } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui';
import { BalanceCard } from '@/components/finance/balance-card';
import { TransactionRow } from '@/components/finance/transaction-row';
import { mockTransactions } from '@/data/mock';
import type { Transaction } from '@/types/finance';

const TOTAL_INCOME = mockTransactions
  .filter((transaction) => transaction.type === 'income')
  .reduce((sum, transaction) => sum + transaction.amount, 0);

const TOTAL_EXPENSE = mockTransactions
  .filter((transaction) => transaction.type === 'expense')
  .reduce((sum, transaction) => sum + transaction.amount, 0);

const BALANCE = TOTAL_INCOME - TOTAL_EXPENSE;

function renderTransaction({ item }: { item: Transaction }) {
  return <TransactionRow transaction={item} />;
}

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <FlashList
        data={mockTransactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        contentContainerClassName="px-5 pb-8"
        ListHeaderComponent={
          <View className="gap-6 pt-4 pb-6">
            <View className="flex-row items-center justify-between">
              <View className="gap-0.5">
                <AppText variant="body" className="text-slate-500">
                  Bienvenido de nuevo
                </AppText>
                <AppText variant="displayBold" className="text-2xl text-white">
                  Krona
                </AppText>
              </View>
              <Pressable className="h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 active:opacity-80">
                <Plus size={22} color="#020617" />
              </Pressable>
            </View>

            <BalanceCard balance={BALANCE} income={TOTAL_INCOME} expense={TOTAL_EXPENSE} />

            <AppText variant="bodyBold" className="text-lg text-white">
              Movimientos recientes
            </AppText>
          </View>
        }
      />
    </SafeAreaView>
  );
}
