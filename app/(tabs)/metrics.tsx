import { BarChart, LineChart, PieChart } from 'react-native-gifted-charts';
import { useCallback, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';

import { AppText, Card } from '@/components/ui';
import { getCategoryStyle } from '@/lib/categories';
import { formatAxisValue, formatCurrency } from '@/lib/format';
import { useAuthStore } from '@/store/auth-store';
import { useCategoryStore } from '@/store/category-store';
import { useCurrencyStore } from '@/store/currency-store';
import { useMetrics } from '@/store/metrics-store';
import { useTransactionStore } from '@/store/transaction-store';

const CHART_COLORS = ['#34d399', '#f472b6', '#fbbf24', '#38bdf8', '#a78bfa', '#fb7185', '#2dd4bf', '#94a3b8'];

export default function MetricsScreen() {
  const user = useAuthStore((state) => state.user);
  const currency = useCurrencyStore((state) => state.currency);
  const { expensesByCategory, monthlySeries, netSeries } = useMetrics();
  const { isLoading, loadTransactions } = useTransactionStore();
  const { categories, loadCategories } = useCategoryStore();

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

  const categoryName = (categoryId: string | null) => {
    if (!categoryId) {
      return 'Sin categoría';
    }
    return categories.find((category) => category.id === categoryId)?.name ?? 'Sin categoría';
  };

  const totalExpenses = useMemo(
    () => expensesByCategory.reduce((sum, metric) => sum + metric.amount, 0),
    [expensesByCategory],
  );

  const hasNetNegative = useMemo(
    () => netSeries.some((point) => point.net < 0),
    [netSeries],
  );

  const netMin = useMemo(() => {
    const min = Math.min(...netSeries.map((point) => point.net), 0);
    return min < 0 ? min : 0;
  }, [netSeries]);

  const formatAxis = (label: string) => {
    const value = Number(label);
    return Number.isNaN(value) ? label : formatAxisValue(value, currency, 'income');
  };

  const pieData = expensesByCategory.map((metric, index) => ({
    value: metric.amount,
    color: getCategoryStyle(categoryName(metric.categoryId)).color ?? CHART_COLORS[index % CHART_COLORS.length],
    gradientCenterColor: getCategoryStyle(categoryName(metric.categoryId)).color ?? CHART_COLORS[index % CHART_COLORS.length],
  }));

  const barData = monthlySeries.flatMap((metric) => [
    {
      value: metric.income,
      frontColor: '#34d399',
      gradientColor: '#059669',
      spacing: 16,
      label: metric.month,
      roundedTop: true,
    },
    {
      value: metric.expense,
      frontColor: '#fb7185',
      gradientColor: '#e11d48',
      spacing: 6,
      roundedTop: true,
    },
  ]);

  const lineData = netSeries.map((point) => ({
    value: point.net,
    label: point.label,
    labelTextStyle: { color: '#64748b', fontSize: 10 },
  }));

  const axisTextStyle = { color: '#64748b', fontSize: 10 };

  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <ScrollView contentContainerClassName="gap-6 px-5 py-6">
        <AppText variant="displayBold" className="text-2xl text-white">
          Métricas
        </AppText>

        <Card className="gap-4">
          <AppText variant="bodyBold" className="text-lg text-white">
            Gastos por categoría
          </AppText>
          {isLoading ? (
            <AppText variant="body" className="text-slate-400">
              Cargando…
            </AppText>
          ) : pieData.length > 0 ? (
            <>
              <PieChart
                data={pieData}
                donut
                radius={100}
                innerRadius={72}
                showGradient
                focusOnPress
                toggleFocusOnPress
                centerLabelComponent={() => (
                  <View className="items-center">
                    <AppText variant="bodyMedium" className="text-xs text-slate-500">
                      Total gastos
                    </AppText>
                    <AppText variant="display" className="text-xl text-white">
                      {formatCurrency(totalExpenses, currency, 'expense', true)}
                    </AppText>
                  </View>
                )}
              />
              <View className="gap-2">
                {expensesByCategory.map((metric, index) => {
                  const color =
                    getCategoryStyle(categoryName(metric.categoryId)).color ??
                    CHART_COLORS[index % CHART_COLORS.length];
                  const percentage = totalExpenses > 0
                    ? Math.round((metric.amount / totalExpenses) * 100)
                    : 0;

                  return (
                    <View key={index} className="flex-row items-center justify-between">
                      <View className="flex-row items-center gap-2">
                        <View className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
                        <AppText variant="body" className="text-slate-400">
                          {categoryName(metric.categoryId)}
                        </AppText>
                        <AppText variant="body" className="text-xs text-slate-500">
                          {percentage}%
                        </AppText>
                      </View>
                      <AppText variant="bodyMedium" className="text-white">
                        {formatCurrency(metric.amount, currency, 'expense')}
                      </AppText>
                    </View>
                  );
                })}
              </View>
            </>
          ) : (
            <AppText variant="body" className="text-slate-400">
              No hay datos de gastos todavía.
            </AppText>
          )}
        </Card>

        <Card className="gap-4">
          <View className="flex-row items-center justify-between">
            <AppText variant="bodyBold" className="text-lg text-white">
              Ingresos vs Gastos
            </AppText>
            <View className="flex-row items-center gap-3">
              <View className="flex-row items-center gap-1">
                <View className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <AppText variant="body" className="text-xs text-slate-400">
                  Ingresos
                </AppText>
              </View>
              <View className="flex-row items-center gap-1">
                <View className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <AppText variant="body" className="text-xs text-slate-400">
                  Gastos
                </AppText>
              </View>
            </View>
          </View>
          {isLoading ? (
            <AppText variant="body" className="text-slate-400">
              Cargando…
            </AppText>
          ) : barData.length > 0 ? (
            <BarChart
              data={barData}
              height={180}
              barWidth={16}
              showGradient
              roundedTop
              noOfSections={3}
              hideRules
              yAxisThickness={0}
              xAxisThickness={0}
              formatYLabel={formatAxis}
              yAxisTextStyle={axisTextStyle}
              xAxisLabelTextStyle={axisTextStyle}
              yAxisTextNumberOfLines={1}
            />
          ) : (
            <AppText variant="body" className="text-slate-400">
              No hay datos de ingresos todavía.
            </AppText>
          )}
        </Card>

        <Card className="gap-4">
          <View className="flex-row items-center justify-between">
            <AppText variant="bodyBold" className="text-lg text-white">
              Saldo acumulado
            </AppText>
            <View className="rounded-full bg-slate-800 px-2 py-0.5">
              <AppText variant="body" className="text-xs text-slate-400">
                Ingresos − Gastos
              </AppText>
            </View>
          </View>
          {isLoading ? (
            <AppText variant="body" className="text-slate-400">
              Cargando…
            </AppText>
          ) : lineData.length > 0 ? (
            <LineChart
              data={lineData}
              height={180}
              areaChart
              curved
              thickness={2}
              color="#34d399"
              startFillColor="#34d399"
              endFillColor="#020617"
              startOpacity={0.35}
              endOpacity={0.02}
              dataPointsRadius={4}
              dataPointsColor="#34d399"
              dataPointsShape="circle"
              noOfSections={3}
              hideRules
              yAxisThickness={0}
              xAxisThickness={0}
              formatYLabel={formatAxis}
              yAxisTextStyle={axisTextStyle}
              xAxisLabelTextStyle={axisTextStyle}
              mostNegativeValue={hasNetNegative ? netMin : undefined}
              noOfSectionsBelowXAxis={hasNetNegative ? 1 : 0}
            />
          ) : (
            <AppText variant="body" className="text-slate-400">
              No hay datos de evolución todavía.
            </AppText>
          )}
        </Card>

        {currency === 'USD' ? (
          <AppText variant="body" className="text-center text-xs text-slate-500">
            * Las cifras en $ USD usan tasa de compra para ingresos y de venta para gastos.
          </AppText>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
