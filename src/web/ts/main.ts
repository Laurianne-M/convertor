import { useHomepage } from "./features/homepage/homepage.js";
import { App } from "./components/App/App.js";
import { useCurrencyConverter } from "./hooks/useCurrencyConverter/useCurrencyConverter.js";
import { AppConstants } from "./constants.js";
import { ServiceContainerImpl } from "./services/ServiceContainer/ServiceContainerImpl.js";

export const main = async () => {
  const container = new ServiceContainerImpl();
  const homepage = useHomepage({
    logger: container.logger,
    localization: container.localization
  });
  const uiStrings = AppConstants.getUIStrings(container.localization);
  const appRoot = document.getElementById("app");
  if (!appRoot) throw new Error("App root element is missing");

  appRoot.replaceChildren(App({
    liveCurrencies: uiStrings.liveCurrencies,
    subtitle: uiStrings.subtitle,
    languages: uiStrings.language,
    selectedLanguage: container.localization.getLocale(),
    onLanguageChange: (lang) => {
      container.localization.setLocale(lang);
      location.reload();
    }
  }));
  homepage.populateTitle(uiStrings.title);

  const baseCurrencySelect = container.dom.getBaseCurrencySelect();
  const desiredCurrencySelect = container.dom.getDesiredCurrencySelect();
  const amountFromFirstCurrencyInput = container.dom.getFirstInputAmount();
  const amountFromSecondCurrencyInput = container.dom.getSecondInputAmount();

  if (
    baseCurrencySelect &&
    desiredCurrencySelect &&
    amountFromFirstCurrencyInput &&
    amountFromSecondCurrencyInput
  ) {
    const currencyConverter = useCurrencyConverter({
      container,
      elements: {
        baseCurrencySelect,
        desiredCurrencySelect,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput
      }
    });
    await currencyConverter.initialize();
    window.addEventListener("pagehide", currencyConverter.dispose, { once: true });
  }
}