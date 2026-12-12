import { useEffect, useMemo } from "react";
import { AppConstants } from "../../constants.js";
import type { ServiceContainer } from "../../services/ServiceContainer/ServiceContainer.js";
import { useCurrencyConverter } from "../../hooks/useCurrencyConverter/useCurrencyConverter.js";
import { Header } from "../Header/Header.js";
import { MainContent } from "../MainContent/MainContent.js";
import { Converter } from "../Converter/Converter.js";

export type AppProps = {
  container: ServiceContainer;
};

export function App({ container }: AppProps) {
  const uiStrings = useMemo(
    () => AppConstants.getUIStrings(container.localization),
    [container.localization]
  );
  const currencyConverter = useCurrencyConverter({
    container,
    initialLiveCurrencies: uiStrings.liveCurrencies
  });

  useEffect(() => {
    document.title = uiStrings.title;
  }, [uiStrings.title]);

  const handleLanguageChange = (language: string): void => {
    container.localization.setLocale(language);
    window.location.reload();
  };

  return (
    <div>
      <Header
        liveCurrencies={currencyConverter.liveCurrencies}
        languages={uiStrings.language}
        selectedLanguage={container.localization.getLocale()}
        onLanguageChange={handleLanguageChange}
      />
      <MainContent subtitle={uiStrings.subtitle} error={currencyConverter.error}>
        <Converter {...currencyConverter} />
      </MainContent>
    </div>
  );
}
