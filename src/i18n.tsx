import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

export type Lang = 'es' | 'en';

/** A piece of copy that exists in both languages. */
export type L<T = string> = Record<Lang, T>;

export const LANGS: Lang[] = ['es', 'en'];
export const DEFAULT_LANG: Lang = 'es';

/** Key used by the switcher and the suggestion banner to remember the visitor's choice. */
export const LANG_PREF_KEY = 'sns-lang-pref';

const LangContext = createContext<Lang>(DEFAULT_LANG);
const AltPathContext = createContext<string>('/en/');

export function LangProvider({
  lang,
  altPath,
  children,
}: {
  lang: Lang;
  altPath: string;
  children: ReactNode;
}) {
  return (
    <LangContext.Provider value={lang}>
      <AltPathContext.Provider value={altPath}>{children}</AltPathContext.Provider>
    </LangContext.Provider>
  );
}

export function useLang(): Lang {
  return useContext(LangContext);
}

/** The current page's URL in the other language — used by the switcher and banner. */
export function useAltPath(): string {
  return useContext(AltPathContext);
}

/** Remember an explicit language choice (switcher click or banner accept). */
export function storeLangPref(lang: Lang) {
  try {
    localStorage.setItem(LANG_PREF_KEY, lang);
  } catch {
    /* storage unavailable (private mode, blocked) — the choice just won't persist */
  }
}

export function readLangPref(): Lang | 'dismissed' | null {
  try {
    const v = localStorage.getItem(LANG_PREF_KEY);
    return v === 'es' || v === 'en' || v === 'dismissed' ? v : null;
  } catch {
    return null;
  }
}

export function dismissLangBanner() {
  try {
    localStorage.setItem(LANG_PREF_KEY, 'dismissed');
  } catch {
    /* ignore */
  }
}
