import stringsEn from "../../strings/strings.en.json";
import stringsFr from "../../strings/strings.fr.json";
import stringsEs from "../../strings/strings.es.json";
import type { LocalizationService } from "./LocalizationService";
import { StringKey } from "./LocalizationService";

type Strings = Record<string, string>;

const strings: Record<string, Strings> = {
  en: stringsEn as Strings,
  fr: stringsFr as Strings,
  es: stringsEs as Strings
};

export class LocalizationServiceImpl implements LocalizationService {
  private static readonly LOCALE = {
    langKey: "lang",
    default: "en"
  };

  setLocale(lang: string): void {
    localStorage.setItem(LocalizationServiceImpl.LOCALE.langKey, lang);
  }

  getLocale(): string {
    try {
      const storedLanguage = localStorage.getItem(LocalizationServiceImpl.LOCALE.langKey);
      if (storedLanguage) return storedLanguage;

      const navigatorLanguage = navigator.language;
      if (!navigatorLanguage) return LocalizationServiceImpl.LOCALE.default;

      return navigatorLanguage.split('-')[0] ?? LocalizationServiceImpl.LOCALE.default;
    } catch {
      return LocalizationServiceImpl.LOCALE.default;
    }
  }

  t(key: StringKey): string {
    const languageStrings = strings[this.getLocale()] ?? strings.en;
    return languageStrings[key] ?? strings.en[key] ?? key;
  }
}