import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FactCard } from '@/components/FactCard';
import { getFacts, setSaved, useStore, useT } from '@/lib/store';
import { useColors } from '@/lib/theme';

export default function SavedFact() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { prefs } = useStore();
  const t = useT();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [fact] = getFacts([id], prefs.lang);
  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 12 }}>
      <View className="flex-row items-center justify-between px-4 pb-2">
        <Pressable accessibilityRole="button" accessibilityLabel={t('back')} onPress={() => router.back()}
          className="-ml-2 h-12 w-12 items-center justify-center active:opacity-60">
          <ArrowLeft size={24} color={colors.fg} />
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => { setSaved(id, false); router.back(); }} className="h-12 justify-center active:opacity-60">
          <Text className="font-sans-bold text-lg text-foreground">{t('remove')}</Text>
        </Pressable>
      </View>
      <View className="mx-4 flex-1">{fact && <FactCard fact={fact} />}</View>
    </View>
  );
}
