import type { UIStringItem } from "../../features/homepage/homepage.types.js";

type LiveCurrenciesProps = {
  currencies: UIStringItem[];
};

export function LiveCurrencies({ currencies }: LiveCurrenciesProps) {
  return (
    <div className="currencies" id="liveCurrenciesContainer">
      {currencies.map(({ id, label }) => (
        <a id={id} key={id}>
          {label}
        </a>
      ))}
    </div>
  );
}
