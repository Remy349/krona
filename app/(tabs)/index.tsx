import { FlashList } from '@shopify/flash-list';
import { Plus } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';

import { AppText, Card } from '@/components/ui';
import { BalanceCard } from '@/components/finance/balance-card';
import { CurrencyToggle } from '@/components/finance/currency-toggle';
import { TransactionModal } from '@/components/finance/transaction-modal';
import { TransactionRow } from '@/components/finance/transaction-row';
import { useAuthStore } from '@/store/auth-store';
import { useCategoryStore } from '@/store/category-store';
import { useCurrencyStore } from '@/store/currency-store';
import { useTransactionStore } from '@/store/transaction-store';
import type { TransactionFormValues } from '@/schemas/transaction';

export default function HomeScreen() {
  const user = useAuthStore((state) => state.user);
  const currency = useCurrencyStore((state) => state.currency);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);
  const { transactions, isLoading, loadTransactions, addTransaction } = useTransactionStore();
  const { categories, loadCategories } = useCategoryStore();
  const [modalVisible, setModalVisible] = useState(false);

  const userId = user?.id;

  useFocusEffect(
    useCallback(() => {
      if (!userId) {
        return;
      }
      loadTransactions(userId);
      loadCategories(userId);
    }, [userId, loadTransactions, loadCategories]),
  );

  const { monthIncome, monthExpense, totalBalance } = useMemo(() => {
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    let monthIncomeTotal = 0;
    let monthExpenseTotal = 0;
    let totalIncome = 0;
    let totalExpense = 0;

    for (const transaction of transactions) {
      if (transaction.type === 'income') {
        totalIncome += transaction.amount;
        if (transaction.transaction_date.startsWith(month)) {
          monthIncomeTotal += transaction.amount;
        }
      } else {
        totalExpense += transaction.amount;
        if (transaction.transaction_date.startsWith(month)) {
          monthExpenseTotal += transaction.amount;
        }
      }
    }

    return {
      monthIncome: monthIncomeTotal,
      monthExpense: monthExpenseTotal,
      totalBalance: totalIncome - totalExpense,
    };
  }, [transactions]);

  const categoryNameById = useCallback(
    (categoryId: string | null) => {
      if (!categoryId) {
        return null;
      }
      return categories.find((category) => category.id === categoryId)?.name ?? null;
    },
    [categories],
  );

  const handleCreateTransaction = async (values: TransactionFormValues) => {
    if (!userId) {
      return false;
    }
    const ok = await addTransaction({
      userId,
      categoryId: values.categoryId,
      title: values.title,
      amount: values.amount,
      type: values.type,
      transactionDate: values.transactionDate,
      note: values.note,
    });
    return ok;
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <FlashList
        data={transactions}
        renderItem={({ item }) => (
          <TransactionRow
            transaction={item}
            currency={currency}
            categoryName={categoryNameById(item.category_id)}
          />
        )}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View className="h-2" />}
        contentContainerClassName="gap-2 px-5 pb-8"
        ListHeaderComponent={
          <View className="gap-6 pt-4 pb-2">
            <View className="flex-row items-center justify-between">
              <View className="gap-0.5">
                <AppText variant="body" className="text-slate-500">
                  Hola, {user?.name?.split(' ')[0] ?? 'invitado'}
                </AppText>
                <AppText variant="displayBold" className="text-2xl text-white">
                  Krona
                </AppText>
              </View>
              <View className="flex-row items-center gap-3">
                <CurrencyToggle currency={currency} onChange={setCurrency} />
                <Pressable
                  onPress={() => setModalVisible(true)}
                  className="h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 active:opacity-80">
                  <Plus size={22} color="#020617" />
                </Pressable>
              </View>
            </View>

            <BalanceCard
              balanceNio={totalBalance}
              incomeNio={monthIncome}
              expenseNio={monthExpense}
              currency={currency}
            />

            <AppText variant="bodyBold" className="text-lg text-white">
              Movimientos recientes
            </AppText>
          </View>
        }
        ListEmptyComponent={
          isLoading ? null : (
            <Card className="items-center gap-2">
              <AppText variant="bodyMedium" className="text-slate-400">
                Aún no hay movimientos
              </AppText>
            </Card>
          )
        }
      />

      <TransactionModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleCreateTransaction}
        categories={categories}
        currency={currency}
      />
    </SafeAreaView>
  );
}
