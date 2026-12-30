import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { alpha } from '@/components/Photo';
import { CATEGORY_BY_ID } from '@/data/categories';
import { getFacts, useStore, useT } from '@/lib/store';

export default function Saved() {
  const { saved, prefs } = useStore();
  const t = useT();
  const insets = useSafeAreaInsets();
  const facts = useMemo(() => getFacts(saved, prefs.lang), [saved, prefs.lang]);
  return (
    <FlatList
      style={{ marginTop: insets.top }}
      data={facts}
      keyExtractor={(f) => f.id}
      contentContainerStyle={{ gap: 10, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24, flexGrow: 1 }}
      ListHeaderComponent={<Text accessibilityRole="header" className="mb-2 font-display text-[40px] leading-[48px] text-foreground">{t('saved')}</Text>}
      ListEmptyComponent={
        <View className="flex-1 justify-center pb-24">
          <Text className="font-display text-3xl text-foreground">{t('savedEmpty')}</Text>
          <Text className="mt-1 font-body text-base leading-6 text-muted-foreground">{t('savedEmptyBody')}</Text>
        </View>
      }
      renderItem={({ item }) => {
        const cat = CATEGORY_BY_ID[item.cat];
        return (
          <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/fact/[id]', params: { id: item.id } })}
            className="rounded-2xl px-5 py-4 border active:opacity-80" style={{ backgroundColor: cat.bg, borderColor: alpha(cat.fg, 0.14) }}>
            <Text className="font-sans-bold text-base" style={{ color: cat.fg }}>{cat.name[prefs.lang]}</Text>
            <Text className="font-display text-2xl leading-[29px]" style={{ color: cat.fg }}>{item.title}</Text>
          </Pressable>
        );
      }}
    />
  );
}
