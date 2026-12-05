import en from "@/locales/en.json";
import hi from "@/locales/hi.json";

export const locales = ["en", "hi"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const dictionaries = { en, hi } as const;

export type Dictionary = typeof en;

type StringPaths<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends readonly unknown[]
      ? never
      : StringPaths<T[K]> extends infer P
        ? P extends string
          ? `${K}.${P}`
          : never
        : never;
}[keyof T & string];

type ArrayPaths<T> = {
  [K in keyof T & string]: T[K] extends readonly unknown[]
    ? K
    : T[K] extends object
      ? `${K}.${ArrayPaths<T[K]>}`
      : never;
}[keyof T & string];

export type TranslationKey = StringPaths<Dictionary>;
export type TranslationArrayKey = ArrayPaths<Dictionary>;
export type TranslationVars = Record<string, string | number>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export function getValue(dictionary: Dictionary, key: string): unknown {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dictionary);
}

export function interpolate(template: string, vars?: TranslationVars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

export function translate(
  dictionary: Dictionary,
  key: string,
  vars?: TranslationVars,
): string {
  const value = getValue(dictionary, key);
  if (typeof value === "string") return interpolate(value, vars);
  if (process.env.NODE_ENV === "development") {
    console.warn(`[i18n] Missing string translation for "${key}"`);
  }
  return key;
}

export function translateList(dictionary: Dictionary, key: string): string[] {
  const value = getValue(dictionary, key);
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value as string[];
  }
  if (process.env.NODE_ENV === "development") {
    console.warn(`[i18n] Missing list translation for "${key}"`);
  }
  return [];
}

export const localeMeta: Record<
  Locale,
  { label: string; short: string; htmlLang: string; dateLocale: string }
> = {
  en: { label: "English", short: "EN", htmlLang: "en", dateLocale: "en-IN" },
  hi: { label: "हिन्दी", short: "HI", htmlLang: "hi", dateLocale: "hi-IN" },
};
