import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, type TextProps } from 'react-native';

import { toLanguage } from '@/shared/i18n/languages';

import { fontsByLanguage } from './fonts';
import { colors, fontSize } from './tokens';

type Props = TextProps & { variant?: 'title' | 'body' };

export function AppText({ variant = 'body', style, ...props }: Props) {
  const { i18n } = useTranslation();
  const fonts = fontsByLanguage[toLanguage(i18n.language)];
  const fontFamily = variant === 'title' ? fonts.semibold : fonts.regular;

  return (
    <Text
      accessibilityRole={variant === 'title' ? 'header' : undefined}
      style={[styles[variant], { fontFamily }, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, color: colors.text },
  body: { fontSize: fontSize.body, color: colors.textSecondary },
});
