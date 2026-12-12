import { useEffect, useMemo, useRef, useState } from "react";
import { AppConstants } from "../../constants.js";
import { useHomepage } from "../../features/homepage/homepage.js";
import { StringKey } from "../../services/Localization/LocalizationService.js";
import type { ExchangeRates } from "../../services/ExchangeRate/ExchangeRateService.js";
import type { ServiceContainer } from "../../services/ServiceContainer/ServiceContainer.js";
import type { Currency, UIStringItem } from "../../features/homepage/homepage.types.js";

type UseCurrencyConverterOptions = {
  container: ServiceContainer;
  initialLiveCurrencies: UIStringItem[];
};

type EditedSide = "base" | "desired";

export type CurrencyConverterModel = {
  currencies: Currency[];
  baseCurrency: string;
  desiredCurrency: string;
  amountFrom: string;
  amountTo: string;
  liveCurrencies: UIStringItem[];
  error: string | null;
  onBaseCurrencyChange: (currency: string) => void;
  onDesiredCurrencyChange: (currency: string) => void;
  onAmountFromChange: (amount: string) => void;
  onAmountToChange: (amount: string) => void;
};

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export function useCurrencyConverter({
  container,
  initialLiveCurrencies
}: UseCurrencyConverterOptions): CurrencyConverterModel {
  const { localization, logger, exchangeRateService } = container;
  const homepage = useHomepage({ logger });
  const currencies = useMemo(
    () => Object.values(AppConstants.getCurrencies(localization)),
    [localization]
  );
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [baseCurrency, setBaseCurrency] = useState(
    () => currencies[0]?.code ?? AppConstants.currencyCodes.USD
  );
  const [desiredCurrency, setDesiredCurrency] = useState<string>(AppConstants.currencyCodes.EUR);
  const [amountFrom, setAmountFrom] = useState("1");
  const [amountTo, setAmountTo] = useState("");
  const [liveCurrencies, setLiveCurrencies] = useState(initialLiveCurrencies);
  const [error, setError] = useState<string | null>(null);
  const editedSide = useRef<EditedSide>("base");

  useEffect(() => {
    let active = true;

    const loadRates = async (): Promise<void> => {
      try {
        const loadedRates = await exchangeRateService.loadRates();
        const marketPrices = homepage.formatLiveCurrencies(
          initialLiveCurrencies,
          loadedRates.rates
        );
        if (!active) return;

        setRates(loadedRates);
        setLiveCurrencies(marketPrices);
      } catch (loadError) {
        if (!active) return;
        logger.error(loadError);
        setError(getErrorMessage(loadError));
      }
    };

    void loadRates();
    return () => {
      active = false;
    };
  }, [exchangeRateService, homepage.formatLiveCurrencies, initialLiveCurrencies, logger]);

  useEffect(() => {
    if (!rates || Number.parseFloat(amountFrom) < 0) return;

    const isBaseEdited = editedSide.current === "base";
    const amount = Number.parseFloat(isBaseEdited ? amountFrom : amountTo) || 0;
    const result = homepage.convert({
      amount,
      fromSelectBaseCurrency: isBaseEdited ? baseCurrency : desiredCurrency,
      toSelectDesiredCurrency: isBaseEdited ? desiredCurrency : baseCurrency,
      rates: rates.rates,
      base: rates.base
    }).toFixed(2);

    if (isBaseEdited) {
      setAmountTo(result);
    } else {
      setAmountFrom(result);
    }
  }, [amountFrom, amountTo, baseCurrency, desiredCurrency, homepage.convert, rates]);

  const showNegativeAmountAlert = (): void => {
    window.alert(localization.t(StringKey.window_alert_negative_number));
  };

  const onBaseCurrencyChange = (currency: string): void => {
    editedSide.current = "base";
    setBaseCurrency(currency);
    if (Number.parseFloat(amountFrom) < 0) showNegativeAmountAlert();
  };

  const onDesiredCurrencyChange = (currency: string): void => {
    editedSide.current = "base";
    setDesiredCurrency(currency);
    if (Number.parseFloat(amountFrom) < 0) showNegativeAmountAlert();
  };

  const onAmountFromChange = (amount: string): void => {
    editedSide.current = "base";
    setAmountFrom(amount);
    if (Number.parseFloat(amount) < 0) showNegativeAmountAlert();
  };

  const onAmountToChange = (amount: string): void => {
    editedSide.current = "desired";
    setAmountTo(amount);
    if (Number.parseFloat(amountFrom) < 0) showNegativeAmountAlert();
  };

  return {
    currencies,
    baseCurrency,
    desiredCurrency,
    amountFrom,
    amountTo,
    liveCurrencies,
    error,
    onBaseCurrencyChange,
    onDesiredCurrencyChange,
    onAmountFromChange,
    onAmountToChange
  };
}
