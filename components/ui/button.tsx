import { ActivityIndicator, Pressable, type PressableProps, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';

export type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'danger';

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-emerald-500',
  ghost: 'bg-transparent',
  outline: 'border border-slate-700 bg-slate-900',
  danger: 'bg-rose-500/10 border border-rose-500/30',
};

const TEXT_STYLES: Record<ButtonVariant, string> = {
  primary: 'text-slate-950',
  ghost: 'text-emerald-400',
  outline: 'text-white',
  danger: 'text-rose-400',
};

const SPINNER_COLORS: Record<ButtonVariant, string> = {
  primary: '#020617',
  ghost: '#34d399',
  outline: '#ffffff',
  danger: '#fb7185',
};

export type ButtonProps = PressableProps & {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  className?: string;
  style?: ViewStyle;
};

export function Button({
  title,
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      className={`items-center justify-center rounded-2xl px-5 py-3.5 active:opacity-80 ${
        isDisabled ? 'opacity-50' : ''
      } ${BUTTON_STYLES[variant]} ${className}`}
      disabled={isDisabled}
      {...props}>
      {loading ? (
        <ActivityIndicator color={SPINNER_COLORS[variant]} />
      ) : (
        <AppText variant="bodyBold" className={TEXT_STYLES[variant]}>
          {title}
        </AppText>
      )}
    </Pressable>
  );
}
