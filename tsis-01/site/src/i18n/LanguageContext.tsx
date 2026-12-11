import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'kk' | 'ru' | 'en';

const SUPPORTED: Lang[] = ['kk', 'ru', 'en'];
const STORAGE_KEY = 'preferred-lang';
const HTML_LANG: Record<Lang, string> = { kk: 'kk', ru: 'ru', en: 'en' };

type LangFile = Record<string, string>;

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && (SUPPORTED as string[]).includes(stored)) return stored as Lang;
  } catch {
    /* storage unavailable */
  }
  const nav = navigator.language.slice(0, 2);
  if ((SUPPORTED as string[]).includes(nav)) return nav as Lang;
  return 'kk';
}

function detectInitialMessages(): Partial<Record<Lang, LangFile>> {
  try {
    const cached = sessionStorage.getItem('lang-cache');
    if (cached) return JSON.parse(cached) as Partial<Record<Lang, LangFile>>;
  } catch {
    /* ignore */
  }
  return {};
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);
  const [messages, setMessages] = useState<Partial<Record<Lang, LangFile>>>(() => detectInitialMessages());

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}lang/${lang}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${lang}.json`);
        return res.json() as Promise<LangFile>;
      })
      .then((data) => {
        if (cancelled) return;
        setMessages((prev) => {
          const next = { ...prev, [lang]: data };
          try {
            sessionStorage.setItem('lang-cache', JSON.stringify(next));
          } catch {
            /* ignore */
          }
          return next;
        });
      })
      .catch((err) => {
        if (!cancelled) console.error(err);
      });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: string) => messages[lang]?.[key] ?? messages.en?.[key] ?? key,
    [messages, lang]
  );

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
