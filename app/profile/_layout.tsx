import { Stack } from 'expo-router';

import { FONT_BODY_BOLD } from '@/constants/fonts';

export default function ProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#0f172a' },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontFamily: FONT_BODY_BOLD,
        },
        contentStyle: { backgroundColor: '#020617' },
      }}>
      <Stack.Screen name="edit" options={{ title: 'Editar perfil' }} />
      <Stack.Screen name="password" options={{ title: 'Cambiar contraseña' }} />
      <Stack.Screen name="sessions" options={{ title: 'Historial de sesiones' }} />
    </Stack>
  );
}
