import type { Currency } from "../../features/homepage/homepage.types.js";

type CurrencyFieldProps = {
  className: "base-currency" | "desired-currency";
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
  className,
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
    <div className={className}>
      <input
        className="amount"
        autoComplete="off"
        placeholder="Amount"
        type="number"
        id={inputId}
        aria-label={amountLabel}
        value={amount}
        onChange={event => onAmountChange(event.currentTarget.value)}
      />
      <select
        className="amount"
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
