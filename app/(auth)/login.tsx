import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AuthHero } from '@/components/auth/auth-hero';
import { AppText, Button, Card, FormField } from '@/components/ui';
import { loginSchema, type LoginFormValues } from '@/schemas/auth';
import { useAuthStore } from '@/store/auth-store';

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const result = await login(values);
    if (!result.ok) {
      setSubmitError(result.error);
    }
  });

  return (
    <View className="flex-1 bg-slate-950">
      <StatusBar style="dark" />

      <AuthHero />

      <KeyboardAvoidingView
        className="absolute inset-0"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-5 py-8"
          keyboardShouldPersistTaps="handled">
          <Card className="gap-5">
            <View className="gap-4">
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Correo electrónico"
                    placeholder="tucorreo@ejemplo.com"
                    icon={Mail}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    textContentType="emailAddress"
                    editable={!isSubmitting}
                    error={errors.email?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Contraseña"
                    placeholder="••••••••"
                    icon={Lock}
                    secure
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoComplete="password"
                    textContentType="password"
                    editable={!isSubmitting}
                    error={errors.password?.message}
                  />
                )}
              />
            </View>

            {submitError ? (
              <View className="rounded-2xl bg-rose-500/10 p-3">
                <AppText variant="bodyMedium" className="text-rose-400">
                  {submitError}
                </AppText>
              </View>
            ) : null}

            <Button
              title="Iniciar sesión"
              onPress={onSubmit}
              loading={isSubmitting}
              disabled={isSubmitting}
            />
          </Card>

          <View className="mt-8 flex-row items-center justify-center gap-1">
            <AppText variant="body" className="text-slate-400">
              ¿No tienes una cuenta?
            </AppText>
            <Link href="/register" asChild>
              <Pressable hitSlop={8} disabled={isSubmitting}>
                <AppText variant="bodyBold" className="text-emerald-400">
                  Crear cuenta
                </AppText>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
