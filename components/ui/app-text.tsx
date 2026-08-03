import { Text, type TextProps } from 'react-native';

export type AppTextVariant =
  | 'display'
  | 'displayBold'
  | 'body'
  | 'bodyMedium'
  | 'bodyBold';

const FONT_CLASSES: Record<AppTextVariant, string> = {
  display: 'font-display',
  displayBold: 'font-display-bold',
  body: 'font-body',
  bodyMedium: 'font-body-medium',
  bodyBold: 'font-body-bold',
};

export type AppTextProps = TextProps & {
  variant?: AppTextVariant;
  className?: string;
};

export function AppText({ variant = 'body', className = '', ...props }: AppTextProps) {
  return <Text className={`${FONT_CLASSES[variant]} ${className}`} {...props} />;
}
