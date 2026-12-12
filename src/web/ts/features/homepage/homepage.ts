import { useCallback } from "react";
import { AppConstants } from "../../constants.js";
import type { LoggerService } from "../../services/Logger/LoggerService.js";
import type { ConvertOperation, UIStringItem } from "./homepage.types.js";

type UseHomepageOptions = {
  logger: LoggerService;
};

export type HomepageHook = {
  convert: (operation: ConvertOperation) => number;
  formatLiveCurrencies: (
    currencies: UIStringItem[],
    rates: Record<string, number>
  ) => UIStringItem[];
};

export function convertCurrency({
  amount,
  fromSelectBaseCurrency,
  toSelectDesiredCurrency,
  rates,
  base
}: ConvertOperation): number {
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
}

export function formatLiveCurrencies(
  currencies: UIStringItem[],
  rates: Record<string, number>,
  logger: LoggerService
): UIStringItem[] {
  const usdRate = rates[AppConstants.currencyCodes.USD];
  if (!usdRate) throw new Error("USD rate is missing or zero");

  return currencies.map(currency => {
    const symbol = AppConstants.metalCode[currency.id];
    if (!symbol) return currency;

    const metalRate = rates[symbol];
    if (!metalRate) {
      logger.warn(AppConstants.NAVBAR_ERROR);
      window.alert(AppConstants.NAVBAR_ERROR);
      return currency;
    }

    const formattedPrice = (usdRate / metalRate).toLocaleString(undefined, {
      maximumFractionDigits: 2
    });
    const metalName = currency.label.split(":")[0];

    return {
      ...currency,
      label: `${metalName}: $${formattedPrice}`
    };
  });
}

export function useHomepage({ logger }: UseHomepageOptions): HomepageHook {
  const convert = useCallback(convertCurrency, []);
  const formatCurrencies = useCallback(
    (currencies: UIStringItem[], rates: Record<string, number>) =>
      formatLiveCurrencies(currencies, rates, logger),
    [logger]
  );

  return {
    convert,
    formatLiveCurrencies: formatCurrencies
  };
}
