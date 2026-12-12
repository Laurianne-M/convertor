import {
  populateLiveNavbar,
  updateLock,
  updateAmount,
  populateTitle
} from "./features/homepage/homepage.js";
import { App } from "./components/App.js";

import {
  AppConstants,
} from './constants.js'

import { ServiceContainerImpl } from "./services/ServiceContainer/ServiceContainerImpl.js";
import type { ServiceContainer } from "./services/ServiceContainer/ServiceContainer.js";

export const setupHomepage = async (
  container: ServiceContainer,
  baseCurrencySelect: HTMLSelectElement,
  desiredCurrencySelect: HTMLSelectElement,
  amountFromFirstCurrencyInput: HTMLInputElement,
  amountFromSecondCurrencyInput: HTMLInputElement
) => {
  container.dom.populateSelect(baseCurrencySelect, AppConstants.getCurrencies(container.localization));
  container.dom.populateSelect(desiredCurrencySelect, AppConstants.getCurrencies(container.localization));
  
  const data = await container.exchangeRateService.loadRates();
  populateLiveNavbar({ rates: data.rates, logger: container.logger });

  amountFromFirstCurrencyInput.value = "1";
  desiredCurrencySelect.value = 'EUR';
  
  updateAmount(
    data,
    amountFromFirstCurrencyInput,
    amountFromSecondCurrencyInput,
    false,
    baseCurrencySelect?.value,
    desiredCurrencySelect?.value,
    container.logger,
    container.localization
  );

  container.dom.addEventListener(
    amountFromFirstCurrencyInput,
    AppConstants.documentEvents.input, () => { 
      updateLock(() => updateAmount(
        data,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput,
        false,
        baseCurrencySelect?.value,
        desiredCurrencySelect?.value,
        container.logger,
        container.localization
      ))
    }
  );

  container.dom.addEventListener(
    baseCurrencySelect,
    AppConstants.documentEvents.change, () => {
      updateLock(() => updateAmount(
        data,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput,
        false,
        baseCurrencySelect?.value,
        desiredCurrencySelect?.value,
        container.logger,
        container.localization
      ))
    }
  );

  container.dom.addEventListener(
    desiredCurrencySelect,
    AppConstants.documentEvents.change, () => {
      updateLock(() => updateAmount(
        data,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput,
        false,
        baseCurrencySelect?.value,
        desiredCurrencySelect?.value,
        container.logger,
        container.localization
      ))
    }
  );

  container.dom.addEventListener(
    amountFromSecondCurrencyInput,
    AppConstants.documentEvents.input, () =>  {
      updateLock(() => updateAmount(
        data,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput,
        true,
        baseCurrencySelect?.value,
        desiredCurrencySelect?.value,
        container.logger,
        container.localization
      ))
    }
  );
}

export const main = async () => {
  const container = new ServiceContainerImpl;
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
  populateTitle(uiStrings.title);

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
      await setupHomepage(
        container,
        baseCurrencySelect,
        desiredCurrencySelect,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput
      )
  }
}