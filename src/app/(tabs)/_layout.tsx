import { Tabs } from 'expo-router/js-tabs';
import { Bookmark, CalendarDays, LayoutGrid, User } from 'lucide-react-native';
import { useT } from '@/lib/store';
import { useColors } from '@/lib/theme';

export default function TabsLayout() {
  const t = useT();
  const c = useColors();
  return (
    <Tabs screenOptions={{
      headerShown: false,
      sceneStyle: { backgroundColor: c.bg },
      tabBarActiveTintColor: c.fg,
      tabBarInactiveTintColor: c.muted,
      tabBarStyle: { backgroundColor: c.bg, borderTopWidth: 0, elevation: 0 },
      tabBarLabelStyle: { fontFamily: 'FiraSansExtraCondensed_700Bold', fontSize: 15 },
    }}>
      <Tabs.Screen name="index" options={{ title: t('categories'), tabBarIcon: ({ color }) => <LayoutGrid size={22} color={color} /> }} />
      <Tabs.Screen name="days" options={{ title: t('days'), tabBarIcon: ({ color }) => <CalendarDays size={22} color={color} /> }} />
      <Tabs.Screen name="saved" options={{ title: t('saved'), tabBarIcon: ({ color }) => <Bookmark size={22} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: t('profile'), tabBarIcon: ({ color }) => <User size={22} color={color} /> }} />
    </Tabs>
  );
}
