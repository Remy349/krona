import { BarChart, LineChart, PieChart } from 'react-native-gifted-charts';
import { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Card } from '@/components/ui';
import { getCategoryStyle } from '@/lib/categories';
import { formatCurrency } from '@/lib/format';
import { useAuthStore } from '@/store/auth-store';
import { useCategoryStore } from '@/store/category-store';
import { useCurrencyStore } from '@/store/currency-store';
import { useMetricsStore } from '@/store/metrics-store';

const CHART_COLORS = ['#34d399', '#f472b6', '#fbbf24', '#38bdf8', '#a78bfa', '#fb7185', '#2dd4bf', '#94a3b8'];

export default function MetricsScreen() {
  const user = useAuthStore((state) => state.user);
  const currency = useCurrencyStore((state) => state.currency);
  const { expensesByCategory, monthlySeries, isLoading, loadMetrics } = useMetricsStore();
  const { categories, loadCategories } = useCategoryStore();

  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      return;
    }
    loadCategories(userId);
    loadMetrics(userId);
  }, [userId, loadCategories, loadMetrics]);

  const categoryName = (categoryId: string | null) => {
    if (!categoryId) {
      return 'Sin categoría';
    }
    return categories.find((category) => category.id === categoryId)?.name ?? 'Sin categoría';
  };

  const pieData = expensesByCategory.map((metric, index) => ({
    value: metric.amount,
    color: getCategoryStyle(categoryName(metric.categoryId)).color ?? CHART_COLORS[index % CHART_COLORS.length],
    text: `${Math.round((metric.amount / (expensesByCategory.reduce((sum, item) => sum + item.amount, 0) || 1)) * 100)}%`,
  }));

  const lineData = monthlySeries.flatMap((metric) => [
    { value: metric.income, label: metric.month },
    { value: metric.expense, label: '' },
  ]);

  const barData = monthlySeries.map((metric) => ({
    value: metric.income,
    label: metric.month,
    frontColor: '#34d399',
    spacing: 8,
  }));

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
                radius={90}
                innerRadius={60}
                showText
                textColor="#020617"
                textSize={12}
              />
              <View className="gap-2">
                {expensesByCategory.map((metric, index) => (
                  <View key={index} className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                      <View
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor:
                            getCategoryStyle(categoryName(metric.categoryId)).color ??
                            CHART_COLORS[index % CHART_COLORS.length],
                        }}
                      />
                      <AppText variant="body" className="text-slate-400">
                        {categoryName(metric.categoryId)}
                      </AppText>
                    </View>
                    <AppText variant="bodyMedium" className="text-white">
                      {formatCurrency(metric.amount, currency, 'expense')}
                    </AppText>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <AppText variant="body" className="text-slate-400">
              No hay datos de gastos todavía.
            </AppText>
          )}
        </Card>

        <Card className="gap-4">
          <AppText variant="bodyBold" className="text-lg text-white">
            Ingresos del mes
          </AppText>
          {isLoading ? (
            <AppText variant="body" className="text-slate-400">
              Cargando…
            </AppText>
          ) : barData.length > 0 ? (
            <BarChart
              data={barData}
              height={160}
              barWidth={22}
              initialSpacing={20}
              spacing={20}
              hideRules
              yAxisThickness={0}
              xAxisThickness={0}
              showFractionalValues={false}
              yAxisTextStyle={{ color: '#64748b' }}
              xAxisLabelTextStyle={{ color: '#64748b', fontSize: 10 }}
            />
          ) : (
            <AppText variant="body" className="text-slate-400">
              No hay datos de ingresos todavía.
            </AppText>
          )}
        </Card>

        <Card className="gap-4">
          <AppText variant="bodyBold" className="text-lg text-white">
            Evolución mensual
          </AppText>
          {isLoading ? (
            <AppText variant="body" className="text-slate-400">
              Cargando…
            </AppText>
          ) : lineData.length > 0 ? (
            <LineChart
              data={lineData}
              height={160}
              curved
              thickness={2}
              color="#34d399"
              hideDataPoints
              yAxisThickness={0}
              xAxisThickness={0}
              yAxisTextStyle={{ color: '#64748b' }}
              xAxisLabelTextStyle={{ color: '#64748b', fontSize: 10 }}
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
