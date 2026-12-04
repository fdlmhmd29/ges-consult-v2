export const locales = ['id', 'en', 'zh', 'ko', 'ja'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'id'

export const localeNames: Record<Locale, string> = {
  id: 'Indonesia',
  en: 'English',
  zh: '中文',
  ko: '한국어',
  ja: '日本語',
}

export const localeFlags: Record<Locale, string> = {
  id: '🇮🇩',
  en: '🇬🇧',
  zh: '🇨🇳',
  ko: '🇰🇷',
  ja: '🇯🇵',
}
