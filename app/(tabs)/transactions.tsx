import DateTimePicker from '@react-native-community/datetimepicker';
import { FlashList } from '@shopify/flash-list';
import { BlurView } from 'expo-blur';
import { CalendarRange, Search } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Button, Card } from '@/components/ui';
import { TransactionRow } from '@/components/finance/transaction-row';
import { useAuthStore } from '@/store/auth-store';
import { useCategoryStore } from '@/store/category-store';
import { useCurrencyStore } from '@/store/currency-store';
import { useTransactionStore } from '@/store/transaction-store';
import type { TransactionType } from '@/types/database';

export default function TransactionsScreen() {
  const user = useAuthStore((state) => state.user);
  const currency = useCurrencyStore((state) => state.currency);
  const { transactions, isLoading, loadTransactions, removeTransaction } = useTransactionStore();
  const { categories, loadCategories } = useCategoryStore();

  const [search, setSearch] = useState('');
  const [type, setType] = useState<TransactionType | null>(null);
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      return;
    }
    loadCategories(userId);
  }, [userId, loadCategories]);

  useEffect(() => {
    if (!userId) {
      return;
    }
    const timer = setTimeout(() => {
      loadTransactions(userId, { type, from, to, search: search || null });
    }, 300);
    return () => clearTimeout(timer);
  }, [userId, search, type, from, to, loadTransactions]);

  const confirmDelete = async () => {
    if (!pendingDeleteId) {
      return;
    }
    await removeTransaction(pendingDeleteId);
    setPendingDeleteId(null);
  };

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
                className={`rounded-xl px-4 py-2 ${
                  isActive ? 'bg-emerald-500' : 'bg-slate-900'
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
        data={transactions}
        renderItem={({ item }) => (
          <View className="flex-row items-center gap-2">
            <TransactionRow
              transaction={item}
              currency={currency}
              categoryName={
                categories.find((category) => category.id === item.category_id)?.name ?? null
              }
            />
            <Pressable
              onPress={() => setPendingDeleteId(item.id)}
              className="rounded-2xl bg-rose-500/10 p-3 active:opacity-60">
              <AppText variant="bodyBold" className="text-rose-400">
                Eliminar
              </AppText>
            </Pressable>
          </View>
        )}
        keyExtractor={(item) => item.id}
        contentContainerClassName="gap-3 px-5 pb-8"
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

      {pendingDeleteId ? (
        <ConfirmDeleteModal
          onCancel={() => setPendingDeleteId(null)}
          onConfirm={confirmDelete}
        />
      ) : null}
    </SafeAreaView>
  );
}

function ConfirmDeleteModal({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}) {
  return (
    <View className="absolute inset-0 z-50">
      <BlurView intensity={40} tint="dark" className="absolute inset-0" />
      <View className="flex-1 items-center justify-center px-8">
        <Card className="w-full gap-5">
          <AppText variant="bodyBold" className="text-lg text-white">
            Eliminar transacción
          </AppText>
          <AppText variant="body" className="text-slate-400">
            Esta acción no se puede deshacer. ¿Deseas continuar?
          </AppText>
          <View className="flex-row gap-3">
            <Button
              title="Cancelar"
              variant="outline"
              className="flex-1"
              onPress={onCancel}
            />
            <Button
              title="Eliminar"
              variant="danger"
              className="flex-1"
              onPress={onConfirm}
            />
          </View>
        </Card>
      </View>
    </View>
  );
}
