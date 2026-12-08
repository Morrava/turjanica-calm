import type { Language } from './translations';

export const LANGUAGES: { code: Language; flag: string; label: string; fullLabel: string }[] = [
  { code: 'nl', flag: '🇳🇱', label: 'NL', fullLabel: 'Nederlands' },
  { code: 'en', flag: '🇬🇧', label: 'EN', fullLabel: 'English' },
  { code: 'de', flag: '🇩🇪', label: 'DE', fullLabel: 'Deutsch' },
  { code: 'fr', flag: '🇫🇷', label: 'FR', fullLabel: 'Français' },
  { code: 'sr', flag: '🇷🇸', label: 'SR', fullLabel: 'Srpski' },
  { code: 'sk', flag: '🇸🇰', label: 'SK', fullLabel: 'Slovenčina' },
  { code: 'cs', flag: '🇨🇿', label: 'CS', fullLabel: 'Čeština' },
  { code: 'hu', flag: '🇭🇺', label: 'HU', fullLabel: 'Magyar' },
];

// Pre-select the visitor's browser language when we support it.
export const detectBrowserLanguage = (): Language | null => {
  if (typeof navigator === 'undefined') return null;
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of prefs) {
    const code = (raw || '').toLowerCase().split('-')[0];
    if (code === 'bs' || code === 'hr' || code === 'sh') return 'sr';
    if (LANGUAGES.some((l) => l.code === code)) return code as Language;
  }
  return null;
};
