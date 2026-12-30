import { Image } from 'expo-image';
import { router } from 'expo-router';
import { memo } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bar } from '@/components/Bar';
import { alpha, Photo } from '@/components/Photo';
import { CATEGORIES, type Category } from '@/data/categories';
import { ALL_THUMB } from '@/data/photos';
import { activeCats, useStore, useT } from '@/lib/store';

const Tile = memo(function Tile({ cat, name, seen, total }: { cat: Category; name: string; seen: number; total: number }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${name}, ${seen}/${total}`}
      onPress={() => router.push({ pathname: '/deck/[cat]', params: { cat: cat.id } })}
      className="h-60 flex-1 overflow-hidden rounded-3xl border active:opacity-80" style={{ backgroundColor: cat.bg, borderColor: alpha(cat.fg, 0.14) }}>
      <View className="absolute inset-x-0 top-0 h-36">
        <Photo category={cat} small />
      </View>
      <View className="flex-1 justify-end gap-2 px-4 pb-4">
        <Text numberOfLines={2} className="font-display text-[23px] leading-[28px]" style={{ color: cat.fg }}>{name}</Text>
        <View>
          <Text className="mb-1.5 font-sans-bold text-base" style={{ color: cat.fg }}>{seen}/{total}</Text>
          <Bar value={seen} total={total} color={cat.fg} label={name} />
        </View>
      </View>
    </Pressable>
  );
});

export default function Home() {
  const s = useStore();
  const t = useT();
  const insets = useSafeAreaInsets();
  const active = activeCats(s, 'all');
  const sum = (m: Record<string, number>) => active.reduce((n, id) => n + (m[id] ?? 0), 0);
  const seen = sum(s.seenCount);
  const total = sum(s.totals);
  return (
    <FlatList
      style={{ marginTop: insets.top }}
      data={CATEGORIES}
      numColumns={2}
      keyExtractor={(c) => c.id}
      // The tiles are light, so all of them are ready before the first scroll.
      initialNumToRender={CATEGORIES.length / 2}
      windowSize={21}
      columnWrapperStyle={{ gap: 12 }}
      contentContainerStyle={{ gap: 12, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 }}
      ListHeaderComponent={
        <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/deck/[cat]', params: { cat: 'all' } })}
          className="overflow-hidden rounded-3xl bg-primary active:opacity-80">
          <Image source={ALL_THUMB} contentFit="cover" style={{ width: '100%', height: 256 }} accessible={false} />
          <View className="px-5 pb-5 pt-4">
            <Text className="font-display text-[40px] leading-[48px] text-primary-foreground">{t('everything')}</Text>
            <Text className="mb-3 font-body text-base text-primary-foreground">{t('everythingSub')}, {seen}/{total}</Text>
            <Bar value={seen} total={total} color="#8F8A94" label={t('everything')} />
          </View>
        </Pressable>
      }
      renderItem={({ item }) => (
        <Tile cat={item} name={item.name[s.prefs.lang]} seen={s.seenCount[item.id] ?? 0} total={s.totals[item.id] ?? 0} />
      )}
    />
  );
}
