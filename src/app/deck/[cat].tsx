import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bar } from '@/components/Bar';
import { SwipeDeck } from '@/components/SwipeDeck';
import { CATEGORY_BY_ID } from '@/data/categories';
import { activeCats, buildDeck, getFacts, resetProgress, useStore, useT } from '@/lib/store';
import { useColors } from '@/lib/theme';

export default function Deck() {
  const { cat = 'all' } = useLocalSearchParams<{ cat: string }>();
  const s = useStore();
  const t = useT();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [deck, setDeck] = useState(() => buildDeck(cat));
  const [at, setAt] = useState(0);
  const { lang } = s.prefs;
  const facts = useMemo(() => getFacts(deck.slice(at, at + 2), lang), [deck, at, lang]);
  const advance = useCallback(() => setAt((n) => n + 1), []);
  const goBack = useCallback(() => setAt((n) => Math.max(0, n - 1)), []);

  const cats = activeCats(s, cat);
  const sum = (m: Record<string, number>) => cats.reduce((n, id) => n + (m[id] ?? 0), 0);
  const seen = sum(s.seenCount);
  const total = sum(s.totals);
  const name = CATEGORY_BY_ID[cat]?.name[lang] ?? t('everything');
  const startOver = () => {
    cats.forEach((id) => resetProgress(id));
    setDeck(buildDeck(cat));
    setAt(0);
  };

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <View className="flex-row items-center gap-2 px-4 pb-3 pt-1">
        <Pressable accessibilityRole="button" accessibilityLabel={t('back')} onPress={() => router.back()}
          className="-ml-2 h-12 w-12 items-center justify-center active:opacity-60">
          <ArrowLeft size={24} color={colors.fg} />
        </Pressable>
        <View className="flex-1">
          <View className="mb-1 flex-row items-baseline justify-between">
            <Text numberOfLines={1} className="flex-1 font-display text-2xl text-foreground">{name}</Text>
            <Text className="font-sans-bold text-lg text-foreground">{seen}/{total}</Text>
          </View>
          <Bar value={seen} total={total} color={colors.fg} label={name} />
        </View>
      </View>
      {facts.length > 0 ? (
        <SwipeDeck facts={facts} onAdvance={advance} onUndo={goBack} />
      ) : (
        <View className="flex-1 justify-center px-6 pb-16">
          <Text accessibilityRole="header" className="font-display text-[48px] leading-[58px] text-foreground">{t(total ? 'doneTitle' : 'noneOnTitle')}</Text>
          <Text className="mt-2 font-body text-lg leading-7 text-foreground">{total ? t('doneBody', { name }) : t('noneOnBody')}</Text>
          {total > 0 && (
            <Pressable accessibilityRole="button" onPress={startOver} className="mt-8 h-14 items-center justify-center rounded-full bg-primary active:opacity-70">
              <Text className="font-sans-bold text-xl text-primary-foreground">{t('startOver')}</Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}
