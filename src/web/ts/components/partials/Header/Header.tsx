import { useCurrencyConverterContext } from "../../contexts/CurrencyConverter/CurrencyConverterContext.js";
import { useLocalizationContext } from "../../contexts/Localization/LocalizationContext.js";
import { LanguageSelector } from "../../design/LanguageSelector/LanguageSelector.js";
import { LiveCurrencies } from "../LiveCurrencies/LiveCurrencies.js";
import styles from "./Header.module.scss";

export function Header() {
  const { liveCurrencies } = useCurrencyConverterContext();
  const { locale, uiStrings, changeLocale } = useLocalizationContext();

  return (
    <header className={styles.header}>
      <div className={styles.liveCurrencies}>
        <LiveCurrencies currencies={liveCurrencies} />
      </div>
      <LanguageSelector
        languages={uiStrings.language}
        selectedLanguage={locale}
        onLanguageChange={changeLocale}
      />
    </header>
  );
}
