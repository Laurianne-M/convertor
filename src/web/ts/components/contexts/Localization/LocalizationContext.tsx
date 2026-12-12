import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { AppConstants } from "../../../constants.js";
import type { LocalizationService } from "../../../services/Localization/LocalizationService.js";

type LocalizationContextValue = {
  localization: LocalizationService;
  locale: string;
  uiStrings: ReturnType<typeof AppConstants.getUIStrings>;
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
    () => AppConstants.getUIStrings(localization),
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
