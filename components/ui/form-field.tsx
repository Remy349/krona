import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';

export type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
  icon?: React.ComponentType<{ size?: number; color?: string }>;
  secure?: boolean;
  className?: string;
};

export function FormField({
  label,
  error,
  icon: Icon,
  secure = false,
  className = '',
  ...props
}: FormFieldProps) {
  const [secureVisible, setSecureVisible] = useState(false);

  return (
    <View className={`gap-2 ${className}`}>
      <AppText variant="bodyMedium" className="text-sm text-slate-400">
        {label}
      </AppText>

      <View
        className={`flex-row items-center rounded-2xl border border-slate-800 bg-slate-900 px-4 ${
          error ? 'border-rose-500' : 'border-slate-800'
        }`}>
        {Icon ? <Icon size={18} color="#64748b" /> : null}
        <TextInput
          className="flex-1 py-3.5 pl-3 font-body text-white placeholder:text-slate-500"
          placeholderTextColor="#64748b"
          secureTextEntry={secure && !secureVisible}
          autoCorrect={false}
          {...props}
        />
        {secure ? (
          <Pressable
            onPress={() => setSecureVisible((visible) => !visible)}
            className="p-1 active:opacity-60"
            hitSlop={8}>
            {secureVisible ? (
              <EyeOff size={18} color="#94a3b8" />
            ) : (
              <Eye size={18} color="#94a3b8" />
            )}
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <AppText variant="body" className="text-sm text-rose-400">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
