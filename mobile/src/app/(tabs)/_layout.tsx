import { Tabs } from 'expo-router/js-tabs';
import { useTranslation } from 'react-i18next';

import { toLanguage } from '@/shared/i18n/languages';
import { fontsByLanguage } from '@/shared/ui/fonts';
import { TabIcon, type TabIconName } from '@/shared/ui/TabIcon';
import { colors } from '@/shared/ui/tokens';

const tabs: { route: string; name: TabIconName }[] = [
  { route: 'index', name: 'today' },
  { route: 'medicines', name: 'medicines' },
  { route: 'records', name: 'records' },
  { route: 'family', name: 'family' },
];

export default function TabsLayout() {
  const { t, i18n } = useTranslation();
  const { semibold } = fontsByLanguage[toLanguage(i18n.language)];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.action,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: { fontFamily: semibold, fontSize: 14 },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      {tabs.map(({ route, name }) => (
        <Tabs.Screen
          key={route}
          name={route}
          options={{
            title: t(`tabs.${name}`),
            tabBarIcon: ({ color }) => <TabIcon name={name} color={color} />,
          }}
        />
      ))}
    </Tabs>
  );
}
