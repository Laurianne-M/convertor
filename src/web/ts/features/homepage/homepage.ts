import { AppConstants } from "../../constants.js";
import type { LoggerService } from "../../services/Logger/LoggerService.js";
import type { ConvertOperation, RatesResponse } from "./homepage.types.js";
import type { LocalizationService } from "../../services/Localization/LocalizationService.js";
import { StringKey } from "../../services/Localization/LocalizationService.js";

export type UseHomepageOptions = {
  logger: LoggerService;
  localization: LocalizationService;
};

export type UpdateAmountOptions = {
  data: RatesResponse | null;
  amountFromFirstCurrencyInput: HTMLInputElement;
  amountFromSecondCurrencyInput: HTMLInputElement;
  reverse?: boolean;
  fromCurrency: string;
  toCurrency: string;
};

export type HomepageHook = {
  populateTitle: (title: string) => void;
  populateLiveNavbar: (rates: Record<string, number>) => void;
  convert: (operation: ConvertOperation) => number;
  updateAmount: (options: UpdateAmountOptions) => Promise<void>;
};

export function useHomepage({ logger, localization }: UseHomepageOptions): HomepageHook {
  const populateTitle = (title: string): void => {
    document.title = title;
  };

  const populateLiveNavbar = (rates: Record<string, number>): void => {
    const usdRate = rates[AppConstants.currencyCodes.USD];
    if (!usdRate) throw new Error("USD rate is missing or zero");

    Object.keys(AppConstants.metalCode).forEach(id => {
      const element = document.getElementById(id);
      if (!element) return;

      const symbol = AppConstants.metalCode[id];
      if (!symbol) return;
      const metalRate = rates[symbol] ?? 0;

      if (metalRate !== undefined && metalRate !== 0) {
        const price = usdRate / metalRate;
        const formattedPrice = price.toLocaleString(undefined, {
          maximumFractionDigits: 2
        });

        const metalName = element.textContent?.split(":")[0];
        element.textContent = `${metalName}: $${formattedPrice}`;
      } else {
        logger.warn(AppConstants.NAVBAR_ERROR);
        window.alert(AppConstants.NAVBAR_ERROR);
      }
    });
  };

  const convert = (operation: ConvertOperation): number => {
    const {
      amount,
      fromSelectBaseCurrency,
      toSelectDesiredCurrency,
      rates,
      base
    } = operation;

    if (fromSelectBaseCurrency === toSelectDesiredCurrency) return amount;

    if (fromSelectBaseCurrency !== base) {
      if (!rates[fromSelectBaseCurrency] || rates[fromSelectBaseCurrency] === 0) {
        return 0;
      }
    }

    const amountInBase = fromSelectBaseCurrency === base
      ? amount
      : amount / (rates[fromSelectBaseCurrency] ?? 1);

    if (toSelectDesiredCurrency !== base && !rates[toSelectDesiredCurrency]) {
      return 0;
    }

    return toSelectDesiredCurrency === base
      ? amountInBase
      : amountInBase * (rates[toSelectDesiredCurrency] ?? 1);
  };

  const updateAmount = async ({
    data,
    amountFromFirstCurrencyInput,
    amountFromSecondCurrencyInput,
    reverse = false,
    fromCurrency,
    toCurrency
  }: UpdateAmountOptions): Promise<void> => {
    if (!data || !data.rates) {
      logger.warn(AppConstants.RATES_LOADING);
      return;
    }

    const firstInputValue = parseFloat(amountFromFirstCurrencyInput.value);
    const secondInputValue = parseFloat(amountFromSecondCurrencyInput.value);

    if (firstInputValue < 0) {
      window.alert(localization.t(StringKey.window_alert_negative_number));
      return;
    }

    const amount = (reverse ? secondInputValue : firstInputValue) || 0;
    const fromSelectBaseCurrency = reverse ? toCurrency : fromCurrency;
    const toSelectDesiredCurrency = reverse ? fromCurrency : toCurrency;

    const result = convert({
      amount,
      fromSelectBaseCurrency,
      toSelectDesiredCurrency,
      rates: data.rates,
      base: data.base
    });

    const inputToUpdate = reverse
      ? amountFromFirstCurrencyInput
      : amountFromSecondCurrencyInput;

    inputToUpdate.value = result.toFixed(2);
  };

  return {
    populateTitle,
    populateLiveNavbar,
    convert,
    updateAmount
  };
}
