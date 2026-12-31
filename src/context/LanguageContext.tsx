'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'ne';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (en: string, ne: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'ne',
  setLang: () => {},
  toggleLang: () => {},
  t: (_en, ne) => ne,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ne');

  useEffect(() => {
    const saved = localStorage.getItem('bhumiraj_lang_v2');
    if (saved === 'en' || saved === 'ne') {
      setLangState(saved);
    }
  }, []);

  function setLang(next: Lang) {
    setLangState(next);
    localStorage.setItem('bhumiraj_lang_v2', next);
  }

  function toggleLang() {
    setLang(lang === 'ne' ? 'en' : 'ne');
  }

  function t(en: string, ne: string) {
    return lang === 'ne' ? ne : en;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
