import { CurrencyField } from "../CurrencyField/CurrencyField.js";
import { SwapButton } from "../SwapButton/SwapButton.js";
import type { CurrencyConverterModel } from "../../hooks/useCurrencyConverter/useCurrencyConverter.js";

type ConverterProps = CurrencyConverterModel;

export function Converter(props: ConverterProps) {
  return (
    <div className="conversion-container">
      <div className="container">
        <CurrencyField
          className="base-currency"
          inputId="amountFromFirstInput"
          selectId="baseCurrency"
          amount={props.amountFrom}
          currency={props.baseCurrency}
          currencies={props.currencies}
          onAmountChange={props.onAmountFromChange}
          onCurrencyChange={props.onBaseCurrencyChange}
          amountLabel="Base amount"
        />
        <SwapButton />
        <CurrencyField
          className="desired-currency"
          inputId="amountFromSecondInput"
          selectId="desiredCurrency"
          amount={props.amountTo}
          currency={props.desiredCurrency}
          currencies={props.currencies}
          onAmountChange={props.onAmountToChange}
          onCurrencyChange={props.onDesiredCurrencyChange}
          amountLabel="Desired amount"
        />
      </div>
    </div>
  );
}
