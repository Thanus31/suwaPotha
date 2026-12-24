import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from './AppText';
import { colors, fontSize, radius, spacing, touchTarget } from './tokens';

type Props = TextInputProps & { label: string };

export function AppTextField({ label, style, ...props }: Props) {
  return (
    <View style={styles.field}>
      <AppText>{label}</AppText>
      <TextInput accessibilityLabel={label} style={[styles.input, style]} {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.sm },
  input: {
    minHeight: touchTarget.control,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.controlBorder,
    borderRadius: radius.control,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: fontSize.body,
  },
});
