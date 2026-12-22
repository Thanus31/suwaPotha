import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { NotoSansSinhala_400Regular } from '@expo-google-fonts/noto-sans-sinhala/400Regular';
import { NotoSansSinhala_600SemiBold } from '@expo-google-fonts/noto-sans-sinhala/600SemiBold';
import { NotoSansTamil_400Regular } from '@expo-google-fonts/noto-sans-tamil/400Regular';
import { NotoSansTamil_600SemiBold } from '@expo-google-fonts/noto-sans-tamil/600SemiBold';

import type { Language } from '@/shared/i18n/languages';

export const fontAssets = {
  Inter_400Regular,
  Inter_600SemiBold,
  NotoSansSinhala_400Regular,
  NotoSansSinhala_600SemiBold,
  NotoSansTamil_400Regular,
  NotoSansTamil_600SemiBold,
};

type FontPair = Record<'regular' | 'semibold', keyof typeof fontAssets>;

export const fontsByLanguage: Record<Language, FontPair> = {
  en: { regular: 'Inter_400Regular', semibold: 'Inter_600SemiBold' },
  si: { regular: 'NotoSansSinhala_400Regular', semibold: 'NotoSansSinhala_600SemiBold' },
  ta: { regular: 'NotoSansTamil_400Regular', semibold: 'NotoSansTamil_600SemiBold' },
};
