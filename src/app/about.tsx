import Constants from 'expo-constants';
import { Image } from 'expo-image';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { ArrowLeft, ExternalLink } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useT } from '@/lib/store';
import { useColors } from '@/lib/theme';

const REPO = 'https://github.com/meandrewandyou/antisocial-media';

export default function About() {
  const t = useT();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [failed, setFailed] = useState(false);
  const part = (title: string, body: string) => (
    <View className="mt-7">
      <Text accessibilityRole="header" className="font-display text-[26px] leading-[33px] text-foreground">{title}</Text>
      <Text className="mt-1 font-body text-[17px] leading-[26px] text-foreground">{body}</Text>
    </View>
  );

  return (
    <ScrollView style={{ marginTop: insets.top }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 4, paddingBottom: insets.bottom + 32 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={t('back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        className="-ml-3 h-12 w-12 items-center justify-center active:opacity-60">
        <ArrowLeft size={26} color={colors.fg} />
      </Pressable>
      <Image source={require('../../assets/splash-icon.png')} style={{ width: 200, height: 200, marginLeft: -26, marginTop: -8 }} accessible={false} />
      <Text accessibilityRole="header" className="font-display text-[40px] leading-[48px] text-foreground">Antisocial Media</Text>
      <Text className="font-body text-base text-muted-foreground">{t('version', { v: Constants.expoConfig?.version ?? '' })}</Text>
      <Text className="mt-5 font-body-bold text-[19px] leading-[28px] text-foreground">{t('aboutLead')}</Text>
      <Text className="mt-3 font-body text-[17px] leading-[26px] text-foreground">{t('aboutWhy')}</Text>
      {part(t('aboutFactsTitle'), t('aboutFacts'))}
      {part(t('aboutPrivacyTitle'), t('aboutPrivacy'))}
      {part(t('aboutCreditsTitle'), t('aboutCredits'))}
      <Pressable accessibilityRole="link" onPress={() => { Linking.openURL(REPO).catch(() => setFailed(true)); }}
        className="mt-8 h-14 flex-row items-center justify-center gap-2 rounded-full bg-primary active:opacity-70">
        <Text className="font-sans-bold text-xl text-primary-foreground">{t('sourceCode')}</Text>
        <ExternalLink size={19} color={colors.onPrimary} />
      </Pressable>
      {failed && <Text className="mt-3 font-body text-base text-foreground">{t('linkFailed', { url: REPO })}</Text>}
    </ScrollView>
  );
}
