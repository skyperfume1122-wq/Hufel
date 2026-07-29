'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, LANG_CONFIG, t as translate, type LangCode } from '@/data/translations';

interface LanguageContextType {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  availableLangs: typeof LANG_CONFIG;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => key,
  dir: 'ltr',
  isRTL: false,
  availableLangs: LANG_CONFIG,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Detect browser language
    const browserLang = navigator.language?.split('-')[0] as LangCode;
    if (browserLang === 'fa' || browserLang === 'ar') {
      setLangState(browserLang);
    }
    // Load saved preference
    const saved = localStorage.getItem('hufel-lang') as LangCode;
    if (saved && ['en', 'fa', 'ar', 'zh'].includes(saved)) {
      setLangState(saved);
    }
  }, []);

  const setLang = useCallback((newLang: LangCode) => {
    setLangState(newLang);
    localStorage.setItem('hufel-lang', newLang);
    // Set HTML attributes
    document.documentElement.lang = newLang === 'fa' ? 'fa' : newLang === 'ar' ? 'ar' : newLang === 'zh' ? 'zh' : 'en';
    document.documentElement.dir = LANG_CONFIG[newLang].dir;
  }, []);

  const dir = LANG_CONFIG[lang].dir;
  const isRTL = dir === 'rtl';

  const t = useCallback((key: string) => {
    return translate(key, lang);
  }, [lang]);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir, isRTL, availableLangs: LANG_CONFIG }}>
      <div dir={dir} className={isRTL ? 'font-fa' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
