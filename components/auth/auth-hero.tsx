import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui';

export function AuthHero() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="h-[40%] items-center justify-start rounded-b-[40px] bg-emerald-500 px-6"
      style={{ paddingTop: insets.top + 56 }}>
      <AppText variant="displayBold" className="text-center text-5xl text-slate-950">
        Krona
      </AppText>
    </View>
  );
}
