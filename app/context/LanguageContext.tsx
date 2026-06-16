'use client';

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface LanguageContextType {
  lang: string;
  setLang: (lang: string) => void;
}


const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
  initialLang = "en",
}: {
  children: ReactNode;
  initialLang?: string;
}) {
  const [lang, setLang] = useState(initialLang);

  const changeLanguage = (newLang: string) => {
    setLang(newLang);
    document.cookie = `lang=${newLang}; path=/; max-age=31536000`; // Set cookie for 1 year
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);