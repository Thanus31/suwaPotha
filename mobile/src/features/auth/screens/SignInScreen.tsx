import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/shared/ui/AppButton';
import { AppPasswordField } from '@/shared/ui/AppPasswordField';
import { AppText } from '@/shared/ui/AppText';
import { AppTextField } from '@/shared/ui/AppTextField';
import { colors, spacing } from '@/shared/ui/tokens';

import { useSignIn, WrongPasswordError } from '../hooks/useSignIn';

export function SignInScreen() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { mutate: signIn, isPending, error } = useSignIn();

  return (
    <SafeAreaView style={styles.screen}>
      <AppText variant="title">{t('signIn.title')}</AppText>
      <AppTextField
        label={t('signIn.email')}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <AppPasswordField label={t('signIn.password')} value={password} onChangeText={setPassword} />
      {error && (
        <AppText accessibilityRole="alert" style={styles.error}>
          {t(error instanceof WrongPasswordError ? 'signIn.wrong' : 'signIn.offline')}
        </AppText>
      )}
      <AppButton
        label={t('signIn.title')}
        disabled={email === '' || password === '' || isPending}
        onPress={() => signIn({ email, password })}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, gap: spacing.lg },
  error: { color: colors.danger },
});
