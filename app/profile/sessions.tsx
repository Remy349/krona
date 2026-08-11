import { FlashList } from '@shopify/flash-list';
import { Clock } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useFocusEffect } from 'expo-router';

import { AppText, Card } from '@/components/ui';
import { formatDateTime, formatSessionDuration } from '@/lib/format';
import { useAuthStore } from '@/store/auth-store';
import { useSessionStore } from '@/store/session-store';
import type { UserSessionRow } from '@/types/database';

function SessionRow({ session }: { session: UserSessionRow }) {
  return (
    <View className="flex-row items-center gap-3 rounded-2xl bg-slate-900 p-4">
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
        <Clock size={18} color="#34d399" />
      </View>
      <View className="flex-1 gap-0.5">
        <AppText variant="bodyMedium" className="text-white">
          {formatDateTime(session.logged_in_at)}
        </AppText>
        <AppText variant="body" className="text-sm text-slate-500">
          {session.is_active ? 'Sesión activa' : 'Sesión finalizada'}
        </AppText>
      </View>
      <View className="items-end gap-0.5">
        {session.is_active ? (
          <View className="rounded-full bg-emerald-500/10 px-2 py-0.5">
            <AppText variant="bodyMedium" className="text-xs text-emerald-400">
              Actual
            </AppText>
          </View>
        ) : null}
        <AppText variant="bodyMedium" className="text-emerald-400">
          {formatSessionDuration(session.logged_in_at, session.logged_out_at)}
        </AppText>
      </View>
    </View>
  );
}

export default function SessionsScreen() {
  const user = useAuthStore((state) => state.user);
  const { sessions, stats, isLoading, loadSessions } = useSessionStore();
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((value) => value + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        loadSessions(user.id);
      }
    }, [user, loadSessions]),
  );

  return (
    <View className="flex-1 bg-slate-950">
      <FlashList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SessionRow session={item} />}
        ItemSeparatorComponent={() => <View className="h-2" />}
        contentContainerClassName="gap-2 p-5"
        ListHeaderComponent={
          stats ? (
            <Card className="gap-2">
              <AppText variant="bodyMedium" className="text-slate-400">
                Promedio de sesión
              </AppText>
              <AppText variant="display" className="text-2xl text-emerald-400">
                {stats.avg_session_minutes !== null && stats.avg_session_minutes !== undefined
                  ? `${Math.round(stats.avg_session_minutes)} min`
                  : '—'}
              </AppText>
              <AppText variant="body" className="text-sm text-slate-500">
                {stats.total_sessions} sesiones registradas
              </AppText>
            </Card>
          ) : null
        }
        ListEmptyComponent={
          isLoading ? null : (
            <Card className="items-center gap-2">
              <Clock size={24} color="#64748b" />
              <AppText variant="bodyMedium" className="text-slate-400">
                Aún no hay sesiones registradas
              </AppText>
            </Card>
          )
        }
      />
    </View>
  );
}
