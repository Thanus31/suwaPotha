import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { AppTextField } from './AppTextField';
import { colors, touchTarget } from './tokens';

type Props = { label: string; value: string; onChangeText: (text: string) => void };

export function AppPasswordField({ label, value, onChangeText }: Props) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  return (
    <View>
      <AppTextField
        label={label}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoComplete="current-password"
        secureTextEntry={!visible}
        style={styles.input}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t(visible ? 'password.hide' : 'password.show')}
        onPress={() => setVisible(!visible)}
        style={styles.eye}
      >
        <Svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke={colors.textSecondary}>
          <Path strokeWidth={2} d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <Circle strokeWidth={2} cx={12} cy={12} r={3} />
          {visible && <Path strokeWidth={2} d="M4 4l16 16" />}
        </Svg>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { paddingRight: touchTarget.control },
  eye: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: touchTarget.control,
    height: touchTarget.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
