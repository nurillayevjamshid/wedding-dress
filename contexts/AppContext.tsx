
import React, { createContext, useState, ReactNode, useMemo } from 'react';
import { translations } from '../i18n/locales';

type Language = 'uz' | 'ru';
type SiteMode = 'dresses' | 'suits';

interface AppContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  siteMode: SiteMode;
  toggleSiteMode: () => void;
  t: (key: keyof typeof translations['uz']) => string;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('uz');
  const [siteMode, setSiteMode] = useState<SiteMode>('dresses');

  const toggleSiteMode = () => {
    setSiteMode(prevMode => (prevMode === 'dresses' ? 'suits' : 'dresses'));
  };

  const t = useMemo(() => (key: keyof typeof translations['uz']) => {
    return translations[language][key] || key;
  }, [language]);

  const value = {
    language,
    setLanguage,
    siteMode,
    toggleSiteMode,
    t,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
