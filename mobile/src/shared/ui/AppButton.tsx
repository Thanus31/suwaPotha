import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet } from 'react-native';

import { toLanguage } from '@/shared/i18n/languages';

import { AppText } from './AppText';
import { fontsByLanguage } from './fonts';
import { colors, fontSize, radius, touchTarget } from './tokens';

type Props = { label: string; onPress: () => void; disabled?: boolean };

export function AppButton({ label, onPress, disabled = false }: Props) {
  const { i18n } = useTranslation();
  const { semibold } = fontsByLanguage[toLanguage(i18n.language)];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled]}
    >
      <AppText style={[styles.label, { fontFamily: semibold }]}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: touchTarget.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.action,
    backgroundColor: colors.action,
  },
  disabled: { opacity: 0.5 },
  label: { color: colors.onAction, fontSize: fontSize.action },
});
