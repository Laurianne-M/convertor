import { CurrencyField } from "../../design/CurrencyField/CurrencyField.js";
import { SwapButton } from "../../design/SwapButton/SwapButton.js";
import { useCurrencyConverterContext } from "../../contexts/CurrencyConverter/CurrencyConverterContext.js";
import styles from "./Converter.module.scss";

export function Converter() {
  const currencyConverter = useCurrencyConverterContext();
  return (
    <div className={styles.conversionContainer}>
      <div className={styles.converter}>
        <CurrencyField
          variant="baseCurrency"
          inputId="amountFromFirstInput"
          selectId="baseCurrency"
          amount={currencyConverter.amountFrom}
          currency={currencyConverter.baseCurrency}
          currencies={currencyConverter.currencies}
          onAmountChange={currencyConverter.onAmountFromChange}
          onCurrencyChange={currencyConverter.onBaseCurrencyChange}
          amountLabel="Base amount"
        />
        <SwapButton />
        <CurrencyField
          variant="desiredCurrency"
          inputId="amountFromSecondInput"
          selectId="desiredCurrency"
          amount={currencyConverter.amountTo}
          currency={currencyConverter.desiredCurrency}
          currencies={currencyConverter.currencies}
          onAmountChange={currencyConverter.onAmountToChange}
          onCurrencyChange={currencyConverter.onDesiredCurrencyChange}
          amountLabel="Desired amount"
        />
      </div>
    </div>
  );
}
