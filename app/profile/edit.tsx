import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, User } from 'lucide-react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AppText, Button, Card, FormField } from '@/components/ui';
import { updateProfileSchema, type UpdateProfileFormValues } from '@/schemas/auth';
import { useAuthStore } from '@/store/auth-store';

export default function EditProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdateProfileFormValues>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const result = await updateProfile({
      name: values.name,
      email: values.email,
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
            </View>

            {submitError ? (
              <View className="rounded-2xl bg-rose-500/10 p-3">
                <AppText variant="bodyMedium" className="text-rose-400">
                  {submitError}
                </AppText>
              </View>
            ) : null}

            <Button
              title="Guardar cambios"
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
