import { View } from 'react-native';

import type { LucideIcon } from 'lucide-react-native';

export type IconBadgeProps = {
  icon: LucideIcon;
  color?: string;
  backgroundColor?: string;
  size?: number;
  className?: string;
};

export function IconBadge({
  icon: Icon,
  color = '#34d399',
  backgroundColor = 'bg-emerald-500/10',
  size = 22,
  className = '',
}: IconBadgeProps) {
  return (
    <View className={`h-12 w-12 items-center justify-center rounded-2xl ${backgroundColor} ${className}`}>
      <Icon size={size} color={color} />
    </View>
  );
}
