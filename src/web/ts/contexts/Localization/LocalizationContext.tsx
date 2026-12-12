import { createContext, useContext, useMemo, type ReactNode } from "react";
import { AppConstants } from "../../constants.js";
import type { LocalizationService } from "../../services/Localization/LocalizationService.js";

type LocalizationContextValue = {
  localization: LocalizationService;
  uiStrings: ReturnType<typeof AppConstants.getUIStrings>;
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
  const uiStrings = useMemo(
    () => AppConstants.getUIStrings(localization),
    [localization]
  );
  const value = useMemo(
    () => ({ localization, uiStrings }),
    [localization, uiStrings]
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
