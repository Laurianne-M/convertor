import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { LocalizationService } from "../../../services/Localization/LocalizationService.js";
import { StringKey } from "../../../services/Localization/LocalizationService.js";

function getUIStrings(localization: LocalizationService) {
  return {
    liveCurrencies: [
      { id: "gold", label: localization.t(StringKey.symbols_metals_label_gold) },
      { id: "silver", label: localization.t(StringKey.symbols_metals_label_silver) },
      { id: "btc", label: localization.t(StringKey.symbols_crypto_label_bitcoin) }
    ],
    title: localization.t(StringKey.website_title),
    subtitle: [
      { id: "currencyConvertor", label: localization.t(StringKey.homepage_title) }
    ],
    language: [
      { id: "en", label: localization.t(StringKey.lang_en), flag: "🇺🇸", active: true },
      { id: "fr", label: localization.t(StringKey.lang_fr), flag: "🇫🇷", active: false },
      { id: "es", label: localization.t(StringKey.lang_es), flag: "🇪🇸", active: false }
    ]
  };
}

type LocalizationContextValue = {
  localization: LocalizationService;
  locale: string;
  uiStrings: ReturnType<typeof getUIStrings>;
  changeLocale: (locale: string) => void;
};

type LocalizationProviderProps = {
  localization: LocalizationService;
  children: ReactNode;
};

const LocalizationContext = createContext<LocalizationContextValue | undefined>(undefined);

export function LocalizationProvider({
  localization,
  children
}: LocalizationProviderProps) {
  const [locale, setLocale] = useState(() => localization.getLocale());
  const changeLocale = useCallback((newLocale: string) => {
    localization.setLocale(newLocale);
    setLocale(newLocale);
  }, [localization]);
  const uiStrings = useMemo(
    () => getUIStrings(localization),
    [localization, locale]
  );
  const value = useMemo(
    () => ({ localization, locale, uiStrings, changeLocale }),
    [localization, locale, uiStrings, changeLocale]
  );

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
}

export function useLocalizationContext(): LocalizationContextValue {
  const localizationContext = useContext(LocalizationContext);
  if (!localizationContext) {
    throw new Error("useLocalizationContext must be used within a LocalizationProvider");
  }

  return localizationContext;
}
