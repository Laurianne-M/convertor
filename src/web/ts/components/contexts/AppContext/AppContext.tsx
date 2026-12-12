import type { ReactNode } from "react";
import type { ServiceContainer } from "../../../services/ServiceContainer/ServiceContainer.js";
import { CurrencyConverterProvider } from "../CurrencyConverter/CurrencyConverterContext.js";
import { useLocalizationContext, LocalizationProvider } from "../Localization/LocalizationContext.js";
import { ServiceProvider } from "../Service/ServiceContext.js";
import { EnvironmentProvider } from "../Environment/EnvironmentContext.js";

type AppContextProps = {
  container: ServiceContainer;
  children: ReactNode;
};

type AppContextProvidersProps = Pick<AppContextProps, "container" | "children">;

function AppContextProviders({ container, children }: AppContextProvidersProps) {
  const { locale, uiStrings } = useLocalizationContext();

  return (
    <CurrencyConverterProvider
      container={container}
      locale={locale}
      initialLiveCurrencies={uiStrings.liveCurrencies}
    >
      {children}
    </CurrencyConverterProvider>
  );
}

export function AppContext({ container, children }: AppContextProps) {
  return (
    <ServiceProvider container={container}>
      <EnvironmentProvider>
        <LocalizationProvider localization={container.localization}>
          <AppContextProviders container={container}>
            {children}
          </AppContextProviders>
        </LocalizationProvider>
      </EnvironmentProvider>
    </ServiceProvider>
  );
}
