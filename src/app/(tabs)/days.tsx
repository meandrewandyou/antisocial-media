import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { monthDay, useStore, useT } from '@/lib/store';

const YEAR = 2024; // a leap year, so 29 February can be chosen
const MONTHS = Array.from({ length: 12 }, (_, i) => i);
const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const open = (day: string) => router.push({ pathname: '/today', params: { day } });

export default function Days() {
  const { prefs } = useStore();
  const t = useT();
  const insets = useSafeAreaInsets();
  const today = monthDay(new Date());
  const [month, setMonth] = useState(() => new Date().getMonth());
  const dates = Array.from({ length: new Date(YEAR, month + 1, 0).getDate() }, (_, i) => new Date(YEAR, month, i + 1));

  return (
    <ScrollView style={{ marginTop: insets.top }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32 }}>
      <Text accessibilityRole="header" className="font-display text-[40px] leading-[48px] text-foreground">{t('daysTitle')}</Text>
      <Text className="mt-1 font-body text-base text-muted-foreground">{t('daysSub')}</Text>

      <View className="mt-6 flex-row flex-wrap" accessibilityRole="radiogroup">
        {MONTHS.map((m) => (
          <View key={m} className="w-1/3 p-1">
            <Pressable accessibilityRole="radio" accessibilityState={{ checked: m === month }} onPress={() => setMonth(m)}
              className={`h-12 items-center justify-center rounded-full active:opacity-70 ${m === month ? 'bg-primary' : 'bg-secondary'}`}>
              <Text className={`font-sans-bold text-lg ${m === month ? 'text-primary-foreground' : 'text-foreground'}`}>
                {upperFirst(new Date(YEAR, m, 1).toLocaleDateString(prefs.lang, { month: 'long' }))}
              </Text>
            </Pressable>
          </View>
        ))}
      </View>

      <View className="mt-6 flex-row flex-wrap">
        {dates.map((d) => {
          const day = monthDay(d);
          return (
            <View key={day} style={{ width: `${100 / 7}%` }} className="p-0.5">
              <Pressable accessibilityRole="button" accessibilityLabel={d.toLocaleDateString(prefs.lang, { day: 'numeric', month: 'long' })}
                onPress={() => open(day)}
                className={`h-14 items-center justify-center rounded-2xl border active:bg-secondary ${day === today ? 'border-foreground' : 'border-border'}`}>
                <Text className="font-display text-[24px] leading-[31px] text-foreground">{d.getDate()}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>

      <Pressable accessibilityRole="button" onPress={() => open(today)}
        className="mt-6 h-14 items-center justify-center rounded-full bg-primary active:opacity-70">
        <Text className="font-sans-bold text-xl text-primary-foreground">{t('todayButton')}</Text>
      </Pressable>
    </ScrollView>
  );
}
