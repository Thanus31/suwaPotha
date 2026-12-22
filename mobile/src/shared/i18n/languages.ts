export const languages = ['si', 'ta', 'en'] as const;

export type Language = (typeof languages)[number];

export function toLanguage(code: string | null | undefined): Language {
  return languages.find((language) => language === code) ?? 'en';
}
