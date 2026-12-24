import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';

import { queryClient } from '@/shared/api/queryClient';
import { DatabaseProvider } from '@/shared/db/DatabaseProvider';
import { i18n } from '@/shared/i18n';
import { useSession } from '@/shared/security/session';
import { fontAssets } from '@/shared/ui/fonts';
import { StartupError } from '@/shared/ui/StartupError';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const isSignedIn = useSession((session) => session.token !== null);
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const fontsSettled = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (fontsSettled) SplashScreen.hide();
  }, [fontsSettled]);

  // A font failure falls back to the system font rather than blocking the app.
  if (!fontsSettled) return null;

  return (
    <I18nextProvider i18n={i18n}>
      <StatusBar style="dark" />
      <DatabaseProvider fallback={null} error={<StartupError />}>
        <QueryClientProvider client={queryClient}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={isSignedIn}>
              <Stack.Screen name="(tabs)" />
            </Stack.Protected>
            <Stack.Protected guard={!isSignedIn}>
              <Stack.Screen name="sign-in" />
            </Stack.Protected>
          </Stack>
        </QueryClientProvider>
      </DatabaseProvider>
    </I18nextProvider>
  );
}
