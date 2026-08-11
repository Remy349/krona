import DateTimePicker from '@react-native-community/datetimepicker';
import { FlashList } from '@shopify/flash-list';
import { CalendarRange, Search } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';

import { AppText, Card } from '@/components/ui';
import { TransactionRow } from '@/components/finance/transaction-row';
import { useAuthStore } from '@/store/auth-store';
import { useCategoryStore } from '@/store/category-store';
import { useCurrencyStore } from '@/store/currency-store';
import { useTransactionStore } from '@/store/transaction-store';
import type { TransactionType } from '@/types/database';

export default function TransactionsScreen() {
  const user = useAuthStore((state) => state.user);
  const currency = useCurrencyStore((state) => state.currency);
  const { transactions, isLoading, loadTransactions } = useTransactionStore();
  const { categories, loadCategories } = useCategoryStore();

  const [search, setSearch] = useState('');
  const [type, setType] = useState<TransactionType | null>(null);
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);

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

  const filtered = useMemo(() => {
    return transactions.filter((transaction) => {
      if (type && transaction.type !== type) {
        return false;
      }
      if (search) {
        const normalized = search.trim().toLowerCase();
        if (!transaction.title.toLowerCase().includes(normalized)) {
          return false;
        }
      }
      if (from && transaction.transaction_date < from) {
        return false;
      }
      if (to && transaction.transaction_date > to) {
        return false;
      }
      return true;
    });
  }, [transactions, type, search, from, to]);

  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <View className="gap-4 px-5 pt-4">
        <AppText variant="displayBold" className="text-2xl text-white">
          Historial
        </AppText>

        <View className="flex-row items-center rounded-2xl border border-slate-800 bg-slate-900 px-4">
          <Search size={18} color="#64748b" />
          <TextInput
            className="flex-1 py-3 pl-3 font-body text-white"
            placeholder="Buscar por título"
            placeholderTextColor="#64748b"
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
          />
        </View>

        <View className="flex-row gap-2">
          {([null, 'expense', 'income'] as (TransactionType | null)[]).map((option) => {
            const label = option === null ? 'Todos' : option === 'expense' ? 'Gasto' : 'Ingreso';
            const isActive = type === option;
            return (
              <Pressable
                key={label}
                onPress={() => setType(option)}
                className={`rounded-xl px-4 py-2 ${isActive ? 'bg-emerald-500' : 'bg-slate-900'
                  }`}>
                <AppText
                  variant="bodyMedium"
                  className={isActive ? 'text-slate-950' : 'text-slate-400'}>
                  {label}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <View className="flex-row gap-2">
          <Pressable
            onPress={() => setShowFromPicker(true)}
            className="flex-1 flex-row items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 active:opacity-60">
            <CalendarRange size={16} color="#64748b" />
            <AppText variant="body" className="text-slate-400">
              {from ?? 'Desde'}
            </AppText>
          </Pressable>
          <Pressable
            onPress={() => setShowToPicker(true)}
            className="flex-1 flex-row items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 active:opacity-60">
            <CalendarRange size={16} color="#64748b" />
            <AppText variant="body" className="text-slate-400">
              {to ?? 'Hasta'}
            </AppText>
          </Pressable>
        </View>

        {(from || to) ? (
          <Pressable
            onPress={() => {
              setFrom(null);
              setTo(null);
            }}>
            <AppText variant="bodyMedium" className="text-emerald-400">
              Limpiar filtros
            </AppText>
          </Pressable>
        ) : null}
      </View>

      <FlashList
        className="mt-4"
        data={filtered}
        renderItem={({ item }) => (
          <TransactionRow
            transaction={item}
            currency={currency}
            categoryName={
              categories.find((category) => category.id === item.category_id)?.name ?? null
            }
          />
        )}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View className="h-2" />}
        contentContainerClassName="gap-2 px-5 pb-8"
        ListEmptyComponent={
          isLoading ? null : (
            <Card className="items-center gap-2">
              <AppText variant="bodyMedium" className="text-slate-400">
                No hay movimientos con estos filtros
              </AppText>
            </Card>
          )
        }
      />

      {showFromPicker ? (
        <DateTimePicker
          value={from ? new Date(`${from}T00:00:00`) : new Date()}
          mode="date"
          onChange={(event, date) => {
            setShowFromPicker(false);
            if (event.type === 'set' && date) {
              setFrom(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`);
            }
          }}
        />
      ) : null}

      {showToPicker ? (
        <DateTimePicker
          value={to ? new Date(`${to}T00:00:00`) : new Date()}
          mode="date"
          onChange={(event, date) => {
            setShowToPicker(false);
            if (event.type === 'set' && date) {
              setTo(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`);
            }
          }}
        />
      ) : null}
    </SafeAreaView>
  );
}
