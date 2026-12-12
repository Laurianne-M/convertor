import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AppConstants } from "../../../constants.js";
import type { Currency } from "../../../models/Currency.js";
import type { ConvertOperation } from "../../../models/ConvertOperation.js";
import type { UIStringItem } from "../../../models/UIStringItem.js";
import { StringKey, type LocalizationService } from "../../../services/Localization/LocalizationService.js";
import type { ExchangeRates } from "../../../services/ExchangeRate/ExchangeRateService.js";
import type { LoggerService } from "../../../services/Logger/LoggerService.js";
import type { ServiceContainer } from "../../../services/ServiceContainer/ServiceContainer.js";

const NAVBAR_ERROR = "an error occured while charging the navbar";
const metalCode: Record<string, string> = {
  gold: "XAU",
  silver: "XAG",
  btc: "BTC"
};

type UseCurrencyConverterOptions = {
  container: ServiceContainer;
  locale: string;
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

function getCurrencies(
  localization: LocalizationService
): Record<keyof typeof AppConstants.currencyCodes, Currency> {
  return {
    USD: { code: "USD", name: localization.t(StringKey.symbols_currency_label_usd) },
    EUR: { code: "EUR", name: localization.t(StringKey.symbols_currency_label_eur) },
    GBP: { code: "GBP", name: localization.t(StringKey.symbols_currency_label_gbp) },
    JPY: { code: "JPY", name: localization.t(StringKey.symbols_currency_label_jpy) },
    CHF: { code: "CHF", name: localization.t(StringKey.symbols_currency_label_chf) },
    CAD: { code: "CAD", name: localization.t(StringKey.symbols_currency_label_cad) },
    AUD: { code: "AUD", name: localization.t(StringKey.symbols_currency_label_aud) },
    NZD: { code: "NZD", name: localization.t(StringKey.symbols_currency_label_nzd) },
    CNY: { code: "CNY", name: localization.t(StringKey.symbols_currency_label_cny) },
    HKD: { code: "HKD", name: localization.t(StringKey.symbols_currency_label_hkd) },
    SGD: { code: "SGD", name: localization.t(StringKey.symbols_currency_label_sgd) },
    KRW: { code: "KRW", name: localization.t(StringKey.symbols_currency_label_krw) },
    INR: { code: "INR", name: localization.t(StringKey.symbols_currency_label_inr) },
    THB: { code: "THB", name: localization.t(StringKey.symbols_currency_label_thb) },
    MYR: { code: "MYR", name: localization.t(StringKey.symbols_currency_label_myr) },
    IDR: { code: "IDR", name: localization.t(StringKey.symbols_currency_label_idr) },
    PHP: { code: "PHP", name: localization.t(StringKey.symbols_currency_label_php) },
    SEK: { code: "SEK", name: localization.t(StringKey.symbols_currency_label_sek) },
    NOK: { code: "NOK", name: localization.t(StringKey.symbols_currency_label_nok) },
    DKK: { code: "DKK", name: localization.t(StringKey.symbols_currency_label_dkk) },
    PLN: { code: "PLN", name: localization.t(StringKey.symbols_currency_label_pln) },
    CZK: { code: "CZK", name: localization.t(StringKey.symbols_currency_label_czk) },
    HUF: { code: "HUF", name: localization.t(StringKey.symbols_currency_label_huf) },
    MXN: { code: "MXN", name: localization.t(StringKey.symbols_currency_label_mxn) },
    BRL: { code: "BRL", name: localization.t(StringKey.symbols_currency_label_brl) },
    ARS: { code: "ARS", name: localization.t(StringKey.symbols_currency_label_ars) },
    CLP: { code: "CLP", name: localization.t(StringKey.symbols_currency_label_clp) },
    COP: { code: "COP", name: localization.t(StringKey.symbols_currency_label_cop) },
    AED: { code: "AED", name: localization.t(StringKey.symbols_currency_label_aed) },
    SAR: { code: "SAR", name: localization.t(StringKey.symbols_currency_label_sar) },
    ZAR: { code: "ZAR", name: localization.t(StringKey.symbols_currency_label_zar) },
    ILS: { code: "ILS", name: localization.t(StringKey.symbols_currency_label_ils) },
    TRY: { code: "TRY", name: localization.t(StringKey.symbols_currency_label_try) }
  };
}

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
    const symbol = metalCode[currency.id];
    if (!symbol) return currency;

    const metalRate = rates[symbol];
    if (!metalRate) {
      logger.warn(NAVBAR_ERROR);
      window.alert(NAVBAR_ERROR);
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

type CurrencyConverterProviderProps = {
  container: ServiceContainer;
  locale: string;
  initialLiveCurrencies: UIStringItem[];
  children: ReactNode;
};

const CurrencyConverterContext = createContext<CurrencyConverterModel | undefined>(undefined);

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function useCurrencyConverter({
  container,
  locale,
  initialLiveCurrencies
}: UseCurrencyConverterOptions): CurrencyConverterModel {
  const { localization, logger, exchangeRateService } = container;
  const currencies = useMemo(
    () => Object.values(getCurrencies(localization)),
    [localization, locale]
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
        if (!active) return;

        setRates(loadedRates);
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
  }, [exchangeRateService, logger]);

  useEffect(() => {
    if (!rates) {
      setLiveCurrencies(initialLiveCurrencies);
      return;
    }

    try {
      setLiveCurrencies(formatLiveCurrencies(initialLiveCurrencies, rates.rates, logger));
    } catch (formatError) {
      logger.error(formatError);
      setError(getErrorMessage(formatError));
    }
  }, [initialLiveCurrencies, logger, rates]);

  useEffect(() => {
    if (!rates || Number.parseFloat(amountFrom) < 0) return;

    const isBaseEdited = editedSide.current === "base";
    const amount = Number.parseFloat(isBaseEdited ? amountFrom : amountTo) || 0;
    const result = convertCurrency({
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
  }, [amountFrom, amountTo, baseCurrency, desiredCurrency, rates]);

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

export function CurrencyConverterProvider({
  container,
  locale,
  initialLiveCurrencies,
  children
}: CurrencyConverterProviderProps) {
  const currencyConverter = useCurrencyConverter({ container, locale, initialLiveCurrencies });

  return (
    <CurrencyConverterContext.Provider value={currencyConverter}>
      {children}
    </CurrencyConverterContext.Provider>
  );
}

export function useCurrencyConverterContext(): CurrencyConverterModel {
  const currencyConverter = useContext(CurrencyConverterContext);
  if (!currencyConverter) {
    throw new Error("useCurrencyConverterContext must be used within a CurrencyConverterProvider");
  }

  return currencyConverter;
}
