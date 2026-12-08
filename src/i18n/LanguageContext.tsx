import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language, Translations } from './translations';
import { detectBrowserLanguage } from './languages';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  hasChosen: boolean;
  dialogOpen: boolean;
  openLanguageDialog: () => void;
  closeLanguageDialog: () => void;
}

const STORAGE_KEY = 'camping-turjanica-language';

const readStored = (): Language | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && stored in translations) return stored as Language;
  } catch {
    // storage can be blocked (private mode); fall through
  }
  return null;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const stored = readStored();
  const [language, setLanguageState] = useState<Language>(stored ?? detectBrowserLanguage() ?? 'en');
  const [hasChosen, setHasChosen] = useState<boolean>(stored !== null);
  const [dialogOpen, setDialogOpen] = useState<boolean>(stored === null);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setHasChosen(true);
    setDialogOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  // Keep <html lang> in sync (helps screen readers and browser auto-translate prompts)
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language],
    hasChosen,
    dialogOpen,
    openLanguageDialog: () => setDialogOpen(true),
    closeLanguageDialog: () => hasChosen && setDialogOpen(false),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
