import { AppConstants } from "../../constants.js";
import { useHomepage } from "../../features/homepage/homepage.js";
import type { ExchangeRates } from "../../services/ExchangeRate/ExchangeRateService.js";
import type { ServiceContainer } from "../../services/ServiceContainer/ServiceContainer.js";

type CurrencyConverterElements = {
  baseCurrencySelect: HTMLSelectElement;
  desiredCurrencySelect: HTMLSelectElement;
  amountFromFirstCurrencyInput: HTMLInputElement;
  amountFromSecondCurrencyInput: HTMLInputElement;
};

type UseCurrencyConverterOptions = {
  container: ServiceContainer;
  elements: CurrencyConverterElements;
};

export type CurrencyConverterHook = {
  initialize: () => Promise<void>;
  dispose: () => void;
};

export function useCurrencyConverter({
  container,
  elements
}: UseCurrencyConverterOptions): CurrencyConverterHook {
  const {
    baseCurrencySelect,
    desiredCurrencySelect,
    amountFromFirstCurrencyInput,
    amountFromSecondCurrencyInput
  } = elements;
  const homepage = useHomepage({
    logger: container.logger,
    localization: container.localization
  });

  let rates: ExchangeRates | null = null;
  let isUpdating = false;
  let isDisposed = false;
  let initialization: Promise<void> | null = null;
  const update = async (reverse = false): Promise<void> => {
    if (!rates || isUpdating) return;

    isUpdating = true;
    try {
      await homepage.updateAmount({
        data: rates,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput,
        reverse,
        fromCurrency: baseCurrencySelect.value,
        toCurrency: desiredCurrencySelect.value
      });
    } finally {
      isUpdating = false;
    }
  };

  const handleFirstAmountChange = () => { void update(); };
  const handleBaseCurrencyChange = () => { void update(); };
  const handleDesiredCurrencyChange = () => { void update(); };
  const handleSecondAmountChange = () => { void update(true); };

  const listeners = [
    {
      element: amountFromFirstCurrencyInput,
      event: AppConstants.documentEvents.input,
      handler: handleFirstAmountChange
    },
    {
      element: baseCurrencySelect,
      event: AppConstants.documentEvents.change,
      handler: handleBaseCurrencyChange
    },
    {
      element: desiredCurrencySelect,
      event: AppConstants.documentEvents.change,
      handler: handleDesiredCurrencyChange
    },
    {
      element: amountFromSecondCurrencyInput,
      event: AppConstants.documentEvents.input,
      handler: handleSecondAmountChange
    }
  ];

  const initialize = (): Promise<void> => {
    if (initialization) return initialization;

    initialization = (async () => {
      container.dom.populateSelect(
        baseCurrencySelect,
        AppConstants.getCurrencies(container.localization)
      );
      container.dom.populateSelect(
        desiredCurrencySelect,
        AppConstants.getCurrencies(container.localization)
      );

      rates = await container.exchangeRateService.loadRates();
      if (isDisposed) return;

      homepage.populateLiveNavbar(rates.rates);
      amountFromFirstCurrencyInput.value = "1";
      desiredCurrencySelect.value = "EUR";
      await update();

      listeners.forEach(({ element, event, handler }) => {
        element.addEventListener(event, handler);
      });
    })();

    return initialization;
  };

  const dispose = (): void => {
    isDisposed = true;
    listeners.forEach(({ element, event, handler }) => {
      element.removeEventListener(event, handler);
    });
  };

  return { initialize, dispose };
}
