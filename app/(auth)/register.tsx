import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail, User } from 'lucide-react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AuthHero } from '@/components/auth/auth-hero';
import { AppText, Button, Card, FormField } from '@/components/ui';
import { registerSchema, type RegisterFormValues } from '@/schemas/auth';
import { useAuthStore } from '@/store/auth-store';

export default function RegisterScreen() {
  const register = useAuthStore((state) => state.register);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const result = await register({
      name: values.name,
      email: values.email,
      password: values.password,
    });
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
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Nombre completo"
                    placeholder="Juan Pérez"
                    icon={User}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoCapitalize="words"
                    autoComplete="name"
                    textContentType="name"
                    editable={!isSubmitting}
                    error={errors.name?.message}
                  />
                )}
              />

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
                    placeholder="Mínimo 6 caracteres"
                    icon={Lock}
                    secure
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoComplete="new-password"
                    textContentType="newPassword"
                    editable={!isSubmitting}
                    error={errors.password?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Confirmar contraseña"
                    placeholder="Repite tu contraseña"
                    icon={Lock}
                    secure
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoComplete="new-password"
                    textContentType="newPassword"
                    editable={!isSubmitting}
                    error={errors.confirmPassword?.message}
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
              title="Registrarme"
              onPress={onSubmit}
              loading={isSubmitting}
              disabled={isSubmitting}
            />
          </Card>

          <View className="mt-8 flex-row items-center justify-center gap-1">
            <AppText variant="body" className="text-slate-400">
              ¿Ya tienes una cuenta?
            </AppText>
            <Link href="/login" asChild>
              <Pressable hitSlop={8} disabled={isSubmitting}>
                <AppText variant="bodyBold" className="text-emerald-400">
                  Iniciar sesión
                </AppText>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
