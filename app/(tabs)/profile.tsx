import { ChevronRight, Clock, KeyRound, LogOut, UserRound } from 'lucide-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { AppText, Card } from '@/components/ui';
import { useAuthStore } from '@/store/auth-store';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((part) => part.length > 0)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <ScrollView contentContainerClassName="px-5 py-6">
        <View className="gap-6">
          <AppText variant="displayBold" className="text-2xl text-white">
            Perfil
          </AppText>

          <View className="items-center gap-3">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-emerald-500">
              <AppText variant="displayBold" className="text-3xl text-slate-950">
                {getInitials(user.name)}
              </AppText>
            </View>
            <View className="items-center gap-1">
              <AppText variant="bodyBold" className="text-lg text-white">
                {user.name}
              </AppText>
              <AppText variant="body" className="text-slate-400">
                {user.email}
              </AppText>
            </View>
          </View>

          <Card className="gap-1 p-2">
            <Pressable
              onPress={() => router.push('/profile/edit')}
              className="flex-row items-center gap-3 rounded-2xl p-3 active:opacity-60">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <UserRound size={18} color="#34d399" />
              </View>
              <View className="flex-1">
                <AppText variant="bodyMedium" className="text-white">
                  Editar perfil
                </AppText>
                <AppText variant="body" className="text-sm text-slate-500">
                  Nombre y correo electrónico
                </AppText>
              </View>
              <ChevronRight size={18} color="#64748b" />
            </Pressable>

            <Pressable
              onPress={() => router.push('/profile/password')}
              className="flex-row items-center gap-3 rounded-2xl p-3 active:opacity-60">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <KeyRound size={18} color="#34d399" />
              </View>
              <View className="flex-1">
                <AppText variant="bodyMedium" className="text-white">
                  Cambiar contraseña
                </AppText>
                <AppText variant="body" className="text-sm text-slate-500">
                  Actualiza tu contraseña de acceso
                </AppText>
              </View>
              <ChevronRight size={18} color="#64748b" />
            </Pressable>

            <Pressable
              onPress={() => router.push('/profile/sessions')}
              className="flex-row items-center gap-3 rounded-2xl p-3 active:opacity-60">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <Clock size={18} color="#34d399" />
              </View>
              <View className="flex-1">
                <AppText variant="bodyMedium" className="text-white">
                  Historial de sesiones
                </AppText>
                <AppText variant="body" className="text-sm text-slate-500">
                  Fecha, hora y duración de tus accesos
                </AppText>
              </View>
              <ChevronRight size={18} color="#64748b" />
            </Pressable>
          </Card>

          <Pressable
            onPress={handleLogout}
            className="flex-row items-center justify-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 active:opacity-60">
            <LogOut size={18} color="#fb7185" />
            <AppText variant="bodyBold" className="text-rose-400">
              Cerrar sesión
            </AppText>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
