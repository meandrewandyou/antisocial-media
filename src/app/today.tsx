import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { alpha, Photo } from '@/components/Photo';
import { CATEGORY_BY_ID } from '@/data/categories';
import { type DayItem, getDay, monthDay, useStore, useT } from '@/lib/store';

// A different landscape each day, in the colours that belong to it.
const SCENES = ['space', 'earth', 'plants', 'architecture', 'ocean', 'birds', 'weather', 'geography', 'insects', 'animals'];
const isLight = (hex: string) => parseInt(hex.slice(3, 5), 16) > 127; // green is the main part of brightness
const SIZE = { s: [15, 22], m: [17, 25], l: [20, 30] } as const;

export default function Today() {
  // Without a date this is the once-a-day screen; the Days tab passes the chosen one.
  const { day: param } = useLocalSearchParams<{ day?: string }>();
  const asked = param && getDay(param, 'en').length ? param : undefined;
  const [day] = useState(() => asked ?? monthDay(new Date()));
  const { prefs } = useStore();
  const t = useT();
  const insets = useSafeAreaInsets();
  const [month, date] = day.split('-').map(Number);
  const when = new Date(2024, month - 1, date);
  const cat = CATEGORY_BY_ID[SCENES[Math.round(when.getTime() / 86_400_000) % SCENES.length]];
  const items = getDay(day, prefs.lang);
  const [fontSize, lineHeight] = SIZE[prefs.textSize];

  const section = (title: string, list: DayItem[]) => (
    <View className="mt-7">
      <Text accessibilityRole="header" className="font-sans-bold text-xl" style={{ color: cat.fg }}>{title}</Text>
      {list.map((x) => (
        <View key={`${x.year}${x.name}${x.text}`} accessible className="mt-3 flex-row gap-4 border-t pt-3" style={{ borderColor: alpha(cat.fg, 0.25) }}>
          <Text className="w-14 font-display text-[26px] leading-[32px]" style={{ color: cat.fg }}>{x.year}</Text>
          <View className="flex-1">
            {x.name !== '' && <Text className="font-display text-[24px] leading-[31px]" style={{ color: cat.fg }}>{x.name}</Text>}
            <Text className="font-body" style={{ color: cat.fg, fontSize, lineHeight }}>{x.text}</Text>
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <View className="flex-1" style={{ backgroundColor: cat.bg }}>
      <StatusBar style={isLight(cat.fg) ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View className="h-80 justify-end">
          <View className="absolute inset-0">
            <Photo category={cat} />
            <LinearGradient colors={[alpha(cat.bg, 0), cat.bg]} locations={[0.3, 1]} style={{ position: 'absolute', inset: 0 }} />
          </View>
          <Text accessibilityRole="header" className="px-6 font-display text-[60px] leading-[72px]" style={{ color: cat.fg }}>
            {when.toLocaleDateString(prefs.lang, { day: 'numeric', month: 'long' })}
          </Text>
        </View>
        <View className="px-6">
          {section(t('bornToday'), items.filter((x) => x.kind === 'b'))}
          {section(t('thisDay'), items.filter((x) => x.kind === 'e'))}
        </View>
      </ScrollView>
      <View className="px-6 pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
        <Pressable accessibilityRole="button" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          className="h-14 items-center justify-center rounded-full active:opacity-70" style={{ backgroundColor: cat.fg }}>
          <Text className="font-sans-bold text-xl" style={{ color: cat.bg }}>{t(asked ? 'back' : 'startReading')}</Text>
        </Pressable>
      </View>
    </View>
  );
}
