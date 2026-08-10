import DateTimePicker from '@react-native-community/datetimepicker';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { CalendarDays, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Modal,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';

import { AppText, Button, Card } from '@/components/ui';
import { getCategoryStyle } from '@/lib/categories';
import { formatCurrency } from '@/lib/format';
import type { Currency } from '@/lib/currency';
import { transactionSchema, type TransactionFormValues } from '@/schemas/transaction';
import type { CategoryRow, TransactionType } from '@/types/database';

export type TransactionModalProps = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (values: TransactionFormValues) => Promise<boolean>;
  categories: CategoryRow[];
  currency: Currency;
};

function getCategoryName(categoryId: string, categories: CategoryRow[]): string | null {
  return categories.find((category) => category.id === categoryId)?.name ?? null;
}

export function TransactionModal({
  visible,
  onClose,
  onSubmit,
  categories,
  currency,
}: TransactionModalProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: 'expense',
      amount: undefined,
      categoryId: '',
      title: '',
      note: '',
      transactionDate: format(new Date(), 'yyyy-MM-dd'),
    },
  });

  const selectedType = watch('type');
  const selectedCategoryId = watch('categoryId');
  const selectedAmount = watch('amount');

  useEffect(() => {
    if (visible) {
      const firstCategory = categories.find((category) => category.type === type);
      reset({
        type,
        amount: undefined,
        categoryId: firstCategory?.id ?? '',
        title: '',
        note: '',
        transactionDate: format(new Date(), 'yyyy-MM-dd'),
      });
    }
  }, [visible, categories, type, reset]);

  const selectType = (nextType: TransactionType) => {
    setType(nextType);
    setValue('type', nextType);
    const firstCategory = categories.find((category) => category.type === nextType);
    setValue('categoryId', firstCategory?.id ?? '');
  };

  const onSave = handleSubmit(async (values) => {
    setSubmitError(null);
    const ok = await onSubmit(values);
    if (ok) {
      onClose();
    } else {
      setSubmitError('No se pudo guardar la transacción.');
    }
  });

  const categoryName = getCategoryName(selectedCategoryId, categories);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <View className="flex-1 bg-slate-950">
        <View className="flex-row items-center justify-between px-5 pt-4 pb-2">
          <AppText variant="displayBold" className="text-2xl text-white">
            Nueva transacción
          </AppText>
          <Pressable onPress={onClose} className="p-2 active:opacity-60" hitSlop={8}>
            <X size={22} color="#94a3b8" />
          </Pressable>
        </View>

        <ScrollView contentContainerClassName="gap-5 px-5 pb-10">
          <View className="flex-row rounded-2xl bg-slate-900 p-1">
            {(['expense', 'income'] as TransactionType[]).map((option) => {
              const isActive = selectedType === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => selectType(option)}
                  className={`flex-1 items-center rounded-xl py-2.5 ${
                    isActive
                      ? option === 'expense'
                        ? 'bg-rose-500'
                        : 'bg-emerald-500'
                      : 'bg-transparent'
                  }`}>
                  <AppText
                    variant="bodyBold"
                    className={isActive ? 'text-slate-950' : 'text-slate-400'}>
                    {option === 'expense' ? 'Gasto' : 'Ingreso'}
                  </AppText>
                </Pressable>
              );
            })}
          </View>

          <View className="flex-row items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 px-4 py-4">
            <AppText variant="body" className="text-slate-400">
              {categoryName ?? 'Sin categoría'} · {selectedType === 'expense' ? 'Gasto' : 'Ingreso'}
            </AppText>
            <Controller
              control={control}
              name="amount"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className="min-w-24 text-right font-body-bold text-2xl text-white"
                  placeholder="0.00"
                  placeholderTextColor="#64748b"
                  keyboardType="decimal-pad"
                  value={value === undefined || value === null ? '' : String(value)}
                  onChangeText={(text) => {
                    const parsed = parseFloat(text.replace(',', '.'));
                    onChange(Number.isNaN(parsed) ? undefined : parsed);
                  }}
                  onBlur={onBlur}
                  editable={!isSubmitting}
                />
              )}
            />
          </View>

          {errors.amount ? (
            <AppText variant="body" className="text-sm text-rose-400">
              {errors.amount.message}
            </AppText>
          ) : null}

          <View>
            <AppText variant="bodyMedium" className="mb-2 text-sm text-slate-400">
              Categoría
            </AppText>
            <View className="flex-row flex-wrap gap-2">
              {categories
                .filter((category) => category.type === selectedType)
                .map((category) => {
                  const { icon: Icon, color } = getCategoryStyle(category.name);
                  const isSelected = selectedCategoryId === category.id;
                  return (
                    <Pressable
                      key={category.id}
                      onPress={() => setValue('categoryId', category.id)}
                      className={`flex-row items-center gap-2 rounded-2xl border px-3 py-2 ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-800 bg-slate-900'
                      }`}>
                      <Icon size={16} color={color} />
                      <AppText
                        variant="bodyMedium"
                        className={isSelected ? 'text-white' : 'text-slate-400'}>
                        {category.name}
                      </AppText>
                    </Pressable>
                  );
                })}
            </View>
            {errors.categoryId ? (
              <AppText variant="body" className="mt-2 text-sm text-rose-400">
                {errors.categoryId.message}
              </AppText>
            ) : null}
          </View>

          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <View className="gap-2">
                <AppText variant="bodyMedium" className="text-sm text-slate-400">
                  Título
                </AppText>
                <TextInput
                  className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3.5 font-body text-white"
                  placeholder="Ej. Supermercado"
                  placeholderTextColor="#64748b"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  editable={!isSubmitting}
                />
                {errors.title ? (
                  <AppText variant="body" className="text-sm text-rose-400">
                    {errors.title.message}
                  </AppText>
                ) : null}
              </View>
            )}
          />

          <Controller
            control={control}
            name="note"
            render={({ field: { onChange, onBlur, value } }) => (
              <View className="gap-2">
                <AppText variant="bodyMedium" className="text-sm text-slate-400">
                  Nota (opcional)
                </AppText>
                <TextInput
                  className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3.5 font-body text-white"
                  placeholder="Detalles adicionales"
                  placeholderTextColor="#64748b"
                  value={value ?? ''}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  multiline
                  editable={!isSubmitting}
                />
              </View>
            )}
          />

          <Controller
            control={control}
            name="transactionDate"
            render={({ field: { onChange, value } }) => (
              <View className="gap-2">
                <AppText variant="bodyMedium" className="text-sm text-slate-400">
                  Fecha
                </AppText>
                <Pressable
                  onPress={() => setShowDatePicker(true)}
                  className="flex-row items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3.5 active:opacity-60">
                  <CalendarDays size={18} color="#64748b" />
                  <AppText variant="body" className="text-white">
                    {format(new Date(`${value}T00:00:00`), 'EEEE d MMMM yyyy', { locale: es })}
                  </AppText>
                </Pressable>
                {showDatePicker ? (
                  <DateTimePicker
                    value={new Date(`${value}T00:00:00`)}
                    mode="date"
                    maximumDate={new Date()}
                    onChange={(event, date) => {
                      setShowDatePicker(false);
                      if (event.type === 'set' && date) {
                        onChange(format(date, 'yyyy-MM-dd'));
                      }
                    }}
                  />
                ) : null}
                {errors.transactionDate ? (
                  <AppText variant="body" className="text-sm text-rose-400">
                    {errors.transactionDate.message}
                  </AppText>
                ) : null}
              </View>
            )}
          />

          <Card className="gap-2 p-4">
            <AppText variant="body" className="text-sm text-slate-400">
              Vista previa
            </AppText>
            <AppText variant="displayBold" className="text-3xl text-white">
              {selectedAmount !== undefined && selectedAmount !== null
                ? formatCurrency(selectedAmount, currency, selectedType)
                : formatCurrency(0, currency, selectedType)}
            </AppText>
          </Card>

          {submitError ? (
            <View className="rounded-2xl bg-rose-500/10 p-3">
              <AppText variant="bodyMedium" className="text-rose-400">
                {submitError}
              </AppText>
            </View>
          ) : null}

          <Button
            title="Guardar transacción"
            onPress={onSave}
            loading={isSubmitting}
            disabled={isSubmitting}
            variant={selectedType === 'expense' ? 'primary' : 'primary'}
          />
        </ScrollView>
      </View>
    </Modal>
  );
}
