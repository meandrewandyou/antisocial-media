import { memo, useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import { Text, View } from 'react-native';
import { CATEGORY_BY_ID } from '@/data/categories';
import { type Fact, useStore } from '@/lib/store';
import { alpha, Photo } from './Photo';
import { LinearGradient } from 'expo-linear-gradient';

const SIZE = { s: [15, 23], m: [17.5, 27], l: [21, 32] } as const;
const FADE = 120;

export const FactCard = memo(function FactCard({ fact }: { fact: Fact }) {
  const { prefs } = useStore();
  const [height, setHeight] = useState(0);
  const cat = CATEGORY_BY_ID[fact.cat];
  const [fontSize, lineHeight] = SIZE[prefs.textSize];
  return (
    <View className="flex-1 overflow-hidden rounded-3xl" style={{ backgroundColor: cat.bg }}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      <View className="absolute inset-x-0 top-0 h-[42%]" importantForAccessibility="no-hide-descendants">
        <Photo category={cat} />
      </View>
      {height > 0 && (
        // The colour travels with the text, so words never end up on the bare photo while scrolling.
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: height * 0.42 - FADE, minHeight: height }}>
          <LinearGradient colors={[alpha(cat.bg, 0), alpha(cat.bg, 0.8), cat.bg]} locations={[0, 0.65, 1]} style={{ height: FADE }} />
          <View className="flex-1 px-6 pb-9" style={{ backgroundColor: cat.bg }}>
            <Text className="self-start overflow-hidden rounded-full px-3.5 py-1 font-sans-bold text-base"
              style={{ color: cat.bg, backgroundColor: cat.fg, marginTop: -44 }}>
              {cat.name[prefs.lang]}
            </Text>
            <Text accessibilityRole="header" className="mt-3 font-display text-[36px] leading-[43px]" style={{ color: cat.fg }}>
              {fact.title}
            </Text>
            {fact.body.split('\n\n').map((p, i) => (
              <Text key={i} className="mt-4 font-body" style={{ color: cat.fg, fontSize, lineHeight }}>{p}</Text>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
});
