import { Pressable, type PressableProps, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';

export type ButtonVariant = 'primary' | 'ghost' | 'outline';

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-emerald-500',
  ghost: 'bg-transparent',
  outline: 'border border-slate-700 bg-slate-900',
};

const TEXT_STYLES: Record<ButtonVariant, string> = {
  primary: 'text-slate-950',
  ghost: 'text-emerald-400',
  outline: 'text-white',
};

export type ButtonProps = PressableProps & {
  title: string;
  variant?: ButtonVariant;
  className?: string;
  style?: ViewStyle;
};

export function Button({ title, variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <Pressable
      className={`items-center justify-center rounded-2xl px-5 py-3.5 active:opacity-80 ${BUTTON_STYLES[variant]} ${className}`}
      {...props}>
      <AppText variant="bodyBold" className={TEXT_STYLES[variant]}>
        {title}
      </AppText>
    </Pressable>
  );
}
