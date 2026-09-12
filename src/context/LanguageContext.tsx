import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { translations, Language, TranslationSchema } from '../translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationSchema;
  isFrench: boolean;
  isEnglish: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'altcode-lang';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // French must ALWAYS be selected by default on first visit
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'fr' || stored === 'en') {
          return stored;
        }
      } catch (e) {
        // Fallback silently if localStorage is disabled
      }
    }
    return 'fr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  };

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

  // Synchronize document attributes and SEO metadata on language change
  useEffect(() => {
    if (typeof document === 'undefined') return;

    // Update HTML root lang attribute
    document.documentElement.lang = language;

    // Update dynamic SEO title and meta descriptions
    const currentTranslation = translations[language];
    if (currentTranslation?.seo) {
      document.title = currentTranslation.seo.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', currentTranslation.seo.description);
      }

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', currentTranslation.seo.title);
      }

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute('content', currentTranslation.seo.description);
      }
    }
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
      isFrench: language === 'fr',
      isEnglish: language === 'en',
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
