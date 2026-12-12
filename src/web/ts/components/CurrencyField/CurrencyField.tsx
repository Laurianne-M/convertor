import type { Currency } from "../../features/homepage/homepage.types.js";
import styles from "./CurrencyField.module.scss";

type CurrencyFieldProps = {
  variant: "baseCurrency" | "desiredCurrency";
  inputId: string;
  selectId: string;
  amount: string;
  currency: string;
  currencies: Currency[];
  onAmountChange: (amount: string) => void;
  onCurrencyChange: (currency: string) => void;
  amountLabel: string;
};

export function CurrencyField({
  variant,
  inputId,
  selectId,
  amount,
  currency,
  currencies,
  onAmountChange,
  onCurrencyChange,
  amountLabel
}: CurrencyFieldProps) {
  return (
    <div className={styles[variant]}>
      <input
        className={`${styles.amount} ${styles.input}`}
        autoComplete="off"
        placeholder="Amount"
        type="number"
        id={inputId}
        aria-label={amountLabel}
        value={amount}
        onChange={event => onAmountChange(event.currentTarget.value)}
      />
      <select
        className={`${styles.amount} ${styles.currencySelect}`}
        id={selectId}
        aria-label={`${amountLabel} currency`}
        value={currency}
        onChange={event => onCurrencyChange(event.currentTarget.value)}
      >
        {currencies.map(({ code, name }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
