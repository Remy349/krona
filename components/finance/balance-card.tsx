import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react-native';
import { View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { EXCHANGE_RATE_BUY, EXCHANGE_RATE_SELL } from '@/lib/currency';
import type { Currency } from '@/lib/currency';
import { formatCurrency } from '@/lib/format';

export type BalanceCardProps = {
  balanceNio: number;
  incomeNio: number;
  expenseNio: number;
  currency: Currency;
};

export function BalanceCard({
  balanceNio,
  incomeNio,
  expenseNio,
  currency,
}: BalanceCardProps) {
  return (
    <Card className="gap-6">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10">
            <Wallet size={16} color="#34d399" />
          </View>
          <AppText variant="bodyMedium" className="text-slate-400">
            Balance total
          </AppText>
        </View>
        {currency === 'USD' ? (
          <View className="rounded-full bg-slate-800 px-2 py-0.5">
            <AppText variant="body" className="text-xs text-slate-400">
              Tasa: compra {EXCHANGE_RATE_BUY} / venta {EXCHANGE_RATE_SELL}
            </AppText>
          </View>
        ) : null}
      </View>

      <AppText variant="displayBold" className="text-5xl text-white">
        {formatCurrency(balanceNio, currency, 'income', true)}
      </AppText>

      <View className="flex-row gap-4">
        <View className="flex-1 rounded-2xl bg-emerald-500/10 p-4">
          <ArrowDownLeft size={18} color="#34d399" />
          <AppText variant="body" className="mt-2 text-sm text-slate-400">
            Ingresos del mes
          </AppText>
          <AppText variant="display" className="mt-1 text-xl text-emerald-400">
            {formatCurrency(incomeNio, currency, 'income')}
          </AppText>
        </View>

        <View className="flex-1 rounded-2xl bg-rose-500/10 p-4">
          <ArrowUpRight size={18} color="#fb7185" />
          <AppText variant="body" className="mt-2 text-sm text-slate-400">
            Gastos del mes
          </AppText>
          <AppText variant="display" className="mt-1 text-xl text-rose-400">
            {formatCurrency(expenseNio, currency, 'expense')}
          </AppText>
        </View>
      </View>
    </Card>
  );
}
