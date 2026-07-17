import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isHi: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('yuvashakti_language');
    return (saved === 'hi' ? 'hi' : 'en') as Language;
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('yuvashakti_language', lang);
  };

  // Translation lookup function
  const t = (key: string): string => {
    if (!key) return '';
    const cleanKey = key.trim();
    if (language === 'en') return cleanKey;

    // Search in translations
    const translated = translations[cleanKey];
    if (translated) return translated;

    // Try a lowercase lookup as fallback
    const lowerKey = cleanKey.toLowerCase();
    const lowerTranslations: Record<string, string> = {};
    Object.keys(translations).forEach(k => {
      lowerTranslations[k.toLowerCase()] = translations[k];
    });
    
    if (lowerTranslations[lowerKey]) {
      return lowerTranslations[lowerKey];
    }

    // Default back to key
    return cleanKey;
  };

  const isHi = language === 'hi';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isHi }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
