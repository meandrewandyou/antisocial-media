import '@/global.css';
import { Literata_400Regular } from '@expo-google-fonts/literata/400Regular';
import { Literata_700Bold } from '@expo-google-fonts/literata/700Bold';
import { FiraSansExtraCondensed_700Bold } from '@expo-google-fonts/fira-sans-extra-condensed/700Bold';
import { FiraSansExtraCondensed_800ExtraBold } from '@expo-google-fonts/fira-sans-extra-condensed/800ExtraBold';
import { useFonts } from 'expo-font';
import { router, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { claimToday, initStore, useStore } from '@/lib/store';
import { useColors } from '@/lib/theme';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fonts, fontError] = useFonts({
    Literata_400Regular, Literata_700Bold, FiraSansExtraCondensed_700Bold, FiraSansExtraCondensed_800ExtraBold,
  });
  const [stored, setStored] = useState(false);
  const [error, setError] = useState<Error>();
  useEffect(() => { initStore().then(() => setStored(true), setError); }, []);
  if (error) throw error;
  // A missing font falls back to the system one; it should not block reading.
  if (!stored || !(fonts || fontError)) return null;
  return <App />;
}

function App() {
  const { prefs } = useStore();
  const colors = useColors();
  useEffect(() => {
    // Once a day: at the first start, or when the app comes back from the background on a new day.
    const showToday = () => { if (claimToday()) router.push('/today'); };
    showToday();
    void SplashScreen.hideAsync();
    const sub = AppState.addEventListener('change', (state) => { if (state === 'active') showToday(); });
    return () => sub.remove();
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GluestackUIProvider mode={prefs.theme}>
        <StatusBar style={colors.dark ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
          <Stack.Screen name="today" options={{ presentation: 'modal', animation: 'fade' }} />
        </Stack>
      </GluestackUIProvider>
    </GestureHandlerRootView>
  );
}
