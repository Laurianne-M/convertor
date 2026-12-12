import type { ReactNode } from "react";
import { useCurrencyConverterContext } from "../../contexts/CurrencyConverter/CurrencyConverterContext.js";
import { useLocalizationContext } from "../../contexts/Localization/LocalizationContext.js";
import styles from "./MainContent.module.scss";

type MainContentProps = {
  children: ReactNode;
};

export function MainContent({ children }: MainContentProps) {
  const { error } = useCurrencyConverterContext();
  const { uiStrings } = useLocalizationContext();

  return (
    <main className={styles.main}>
      {children}
      {error && <p role="alert">{error}</p>}
      <h1 className={styles.title} id="subtitleContainer">
        {uiStrings.subtitle.map(({ id, label }) => (
          <span id={id} key={id}>
            {label}
          </span>
        ))}
      </h1>
    </main>
  );
}
