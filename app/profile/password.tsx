import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AppText, Button, Card, FormField } from '@/components/ui';
import { changePasswordSchema, type ChangePasswordFormValues } from '@/schemas/auth';
import { useAuthStore } from '@/store/auth-store';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const changePassword = useAuthStore((state) => state.changePassword);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const result = await changePassword({
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
    });
    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }
    router.back();
  });

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-slate-950"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerClassName="p-5 py-6"
        keyboardShouldPersistTaps="handled">
        <View className="gap-6">
          <Card className="gap-5">
            <View className="gap-4">
              <Controller
                control={control}
                name="currentPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Contraseña actual"
                    placeholder="••••••••"
                    icon={Lock}
                    secure
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoComplete="password"
                    textContentType="password"
                    editable={!isSubmitting}
                    error={errors.currentPassword?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="newPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Nueva contraseña"
                    placeholder="Mínimo 6 caracteres"
                    icon={Lock}
                    secure
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoComplete="new-password"
                    textContentType="newPassword"
                    editable={!isSubmitting}
                    error={errors.newPassword?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Confirmar nueva contraseña"
                    placeholder="Repite tu nueva contraseña"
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
              title="Cambiar contraseña"
              onPress={onSubmit}
              loading={isSubmitting}
              disabled={isSubmitting}
            />
          </Card>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
