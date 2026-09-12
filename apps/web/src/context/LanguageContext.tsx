import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Lang } from "../lib/translations";

type LangContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
};

const LangContext = createContext<LangContextType>({ lang: "pl", setLang: () => {} });

const STORAGE_KEY = "mimi-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "pl") return stored;
    // Default to PL for Polish users, EN otherwise
    return navigator.language.startsWith("pl") ? "pl" : "en";
  });

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem(STORAGE_KEY, l);
  }

  // Keep <html lang> in sync for accessibility
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

/** Returns the current language and a `t(key)` helper that picks the right string. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext);

  function t<T extends { en: string; pl: string }>(entry: T): string {
    return entry[lang];
  }

  return { lang, setLang, t };
}
