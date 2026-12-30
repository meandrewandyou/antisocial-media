import { router } from 'expo-router';
import { ChevronRight, RotateCcw } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bar } from '@/components/Bar';
import { ConfirmReset } from '@/components/ConfirmReset';
import { Switch } from '@/components/ui/switch';
import { CATEGORIES, CATEGORY_BY_ID } from '@/data/categories';
import { resetProgress, setPrefs, useStore, useT } from '@/lib/store';
import { useColors } from '@/lib/theme';

function Choice<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: [T, string][]; onChange: (v: T) => void;
}) {
  return (
    <View className="mt-6" accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text className="mb-2 font-sans-bold text-xl text-foreground">{label}</Text>
      <View className="flex-row rounded-full bg-secondary p-1">
        {options.map(([v, text]) => (
          <Pressable key={v} accessibilityRole="radio" accessibilityState={{ checked: v === value }} onPress={() => onChange(v)}
            className={`h-12 flex-1 items-center justify-center rounded-full ${v === value ? 'bg-primary' : ''}`}>
            <Text className={`font-sans-bold text-lg ${v === value ? 'text-primary-foreground' : 'text-foreground'}`}>{text}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const Stat = ({ n, children }: { n: number; children: ReactNode }) => (
  <View className="flex-1">
    <Text className="font-display text-[44px] leading-[46px] text-foreground">{n}</Text>
    <Text className="font-body text-base text-muted-foreground">{children}</Text>
  </View>
);

export default function Profile() {
  const { prefs, seenCount, totals, saved } = useStore();
  const t = useT();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  /** Category id, or 'all'. Kept after closing so the dialog text does not change while it fades out. */
  const [target, setTarget] = useState('all');
  const [asking, setAsking] = useState(false);
  const ask = (id: string) => { setTarget(id); setAsking(true); };
  const read = Object.values(seenCount).reduce((a, b) => a + b, 0);
  const finished = CATEGORIES.filter((c) => totals[c.id] && (seenCount[c.id] ?? 0) >= totals[c.id]).length;
  const track = { false: '#8F8A9440', true: '#8F8A94' };
  const one = CATEGORY_BY_ID[target]?.name[prefs.lang];

  return (
    <>
      <ScrollView style={{ marginTop: insets.top }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32 }}>
        <Text accessibilityRole="header" className="font-display text-[40px] leading-[48px] text-foreground">{t('profile')}</Text>
        <View className="mt-4 flex-row">
          <Stat n={read}>{t('read')}</Stat><Stat n={saved.length}>{t('savedCount')}</Stat><Stat n={finished}>{t('finished')}</Stat>
        </View>

        <Choice label={t('language')} value={prefs.lang} options={[['en', 'English'], ['ru', 'Русский']]} onChange={(lang) => setPrefs({ lang })} />
        <Choice label={t('theme')} value={prefs.theme} options={[['system', t('system')], ['light', t('light')], ['dark', t('dark')]]} onChange={(theme) => setPrefs({ theme })} />
        <Choice label={t('textSize')} value={prefs.textSize} options={[['s', t('small')], ['m', t('medium')], ['l', t('large')]]} onChange={(textSize) => setPrefs({ textSize })} />
        <View className="mt-6 flex-row items-center justify-between">
          <Text className="font-sans-bold text-xl text-foreground">{t('haptics')}</Text>
          <Switch accessibilityLabel={t('haptics')} value={prefs.haptics} onValueChange={(haptics: boolean) => setPrefs({ haptics })} trackColor={track} thumbColor={prefs.haptics ? colors.fg : colors.muted} />
        </View>

        <Pressable accessibilityRole="button" onPress={() => router.push('/about')} className="mt-4 h-12 flex-row items-center justify-between active:opacity-60">
          <Text className="font-sans-bold text-xl text-foreground">{t('about')}</Text>
          <ChevronRight size={22} color={colors.fg} />
        </Pressable>

        <Text accessibilityRole="header" className="mb-2 mt-10 font-display text-3xl text-foreground">{t('mixed')}</Text>
        {CATEGORIES.map((c) => {
          const name = c.name[prefs.lang];
          const seen = seenCount[c.id] ?? 0;
          const on = !prefs.muted.includes(c.id);
          return (
            <View key={c.id} className="flex-row items-center gap-3 py-2">
              <View className="h-9 w-9 rounded-full border border-border" style={{ backgroundColor: c.bg }} />
              <View className="flex-1">
                <View className="mb-1.5 flex-row justify-between gap-2">
                  <Text className="flex-1 font-sans-bold text-lg leading-5 text-foreground">{name}</Text>
                  <Text className="font-sans-bold text-lg leading-5 text-muted-foreground">{seen}/{totals[c.id] ?? 0}</Text>
                </View>
                <Bar value={seen} total={totals[c.id] ?? 0} color={colors.fg} label={name} />
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel={t('resetOneTitle', { name })} disabled={!seen} onPress={() => ask(c.id)}
                className="h-12 w-10 items-center justify-center active:opacity-60 disabled:opacity-25">
                <RotateCcw size={19} color={colors.fg} />
              </Pressable>
              <Switch accessibilityLabel={name} value={on} trackColor={track} thumbColor={on ? colors.fg : colors.muted}
                onValueChange={(v: boolean) => setPrefs({ muted: v ? prefs.muted.filter((x) => x !== c.id) : [...prefs.muted, c.id] })} />
            </View>
          );
        })}

        <Pressable accessibilityRole="button" disabled={!read} onPress={() => ask('all')}
          className="mt-8 h-14 items-center justify-center rounded-full bg-secondary active:opacity-70 disabled:opacity-35">
          <Text className="font-sans-bold text-xl text-foreground">{t('resetAll')}</Text>
        </Pressable>
      </ScrollView>
      <ConfirmReset open={asking}
        title={one ? t('resetOneTitle', { name: one }) : t('resetAllTitle')}
        body={one ? t('resetOneBody') : t('resetAllBody')}
        onClose={() => setAsking(false)}
        onConfirm={() => resetProgress(target === 'all' ? undefined : target)} />
    </>
  );
}
