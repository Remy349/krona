import { View, type ViewProps } from 'react-native';

export type CardProps = ViewProps & {
  className?: string;
};

export function Card({ className = '', ...props }: CardProps) {
  return (
    <View
      className={`rounded-3xl border border-slate-800 bg-slate-900 p-5 ${className}`}
      {...props}
    />
  );
}
