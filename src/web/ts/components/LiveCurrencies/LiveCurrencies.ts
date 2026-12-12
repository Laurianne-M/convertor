import type { UIStringItem } from "../../features/homepage/homepage.types.js";

type LiveCurrenciesProps = {
  currencies: UIStringItem[];
};

export function LiveCurrencies({ currencies }: LiveCurrenciesProps): HTMLElement {
  const container = document.createElement("div");
  container.className = "currencies";
  container.id = "liveCurrenciesContainer";

  currencies.forEach(({ id, label }) => {
    const currency = document.createElement("a");
    currency.id = id;
    currency.textContent = label;
    container.appendChild(currency);
  });

  return container;
}
