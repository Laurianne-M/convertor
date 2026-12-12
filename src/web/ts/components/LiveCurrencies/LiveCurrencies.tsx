import type { UIStringItem } from "../../features/homepage/homepage.types.js";
import styles from "./LiveCurrencies.module.scss";

type LiveCurrenciesProps = {
  currencies: UIStringItem[];
};

const marketClassNames: Record<string, string | undefined> = {
  gold: styles.gold,
  silver: styles.silver,
  btc: styles.bitcoin
};

export function LiveCurrencies({ currencies }: LiveCurrenciesProps) {
  return (
    <div className={styles.currencies} id="liveCurrenciesContainer">
      {currencies.map(({ id, label }) => (
        <a
          className={[styles.currency, marketClassNames[id]]
            .filter((className): className is string => Boolean(className))
            .join(" ")}
          id={id}
          key={id}
        >
          {label}
        </a>
      ))}
    </div>
  );
}
