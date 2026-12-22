import { storeConfig } from "@app/config/store";
import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { useLocation, useNavigate } from "react-router";
import {
  type Language,
  type TranslationKey,
  translations,
} from "./translations";

export type { Language, TranslationKey } from "./translations";

type Replacements = Record<string, string | number>;
type Translate = (key: TranslationKey, replacements?: Replacements) => string;
export type LanguageOption = { label: string; value: Language };

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  languageOptions: LanguageOption[];
  localizePath: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function interpolate(text: string, replacements?: Replacements): string {
  return text.replaceAll(/\$\{([^${}]*)\}/g, (placeholder, key: string) =>
    replacements?.[key] === undefined ? placeholder : String(replacements[key]),
  );
}

export function isLanguage(code: string | undefined): code is Language {
  return code !== undefined && Object.hasOwn(translations, code);
}

// Every URL starts with the language ("/es-ES/product/1/2"); "/" redirects to the default
export function getLanguageFromPath(pathname: string): Language {
  const segment = pathname.split("/")[1];
  return isLanguage(segment) ? segment : storeConfig.defaultLanguage;
}

function stripLanguage(pathname: string): string {
  const segment = pathname.split("/")[1];
  return isLanguage(segment)
    ? pathname.slice(segment.length + 1) || "/"
    : pathname;
}

function localizePath(path: string, language: Language): string {
  return path === "/" ? `/${language}` : `/${language}${path}`;
}

export function LanguageProvider({
  children,
  languageOptions,
}: PropsWithChildren<{ languageOptions: LanguageOption[] }>) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const language = getLanguageFromPath(pathname);

  // Hydration keeps the server's <html lang>, which is wrong on the SPA fallback page
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback(
    (nextLanguage: Language) =>
      navigate(
        `${localizePath(stripLanguage(pathname), nextLanguage)}${search}${hash}`,
      ),
    [navigate, pathname, search, hash],
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      languageOptions,
      localizePath: (path: string) => localizePath(path, language),
    }),
    [language, setLanguage, languageOptions],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export function useTranslate(): Translate {
  const { language } = useLanguage();

  return useCallback(
    (key, replacements) =>
      interpolate(translations[language][key], replacements),
    [language],
  );
}
