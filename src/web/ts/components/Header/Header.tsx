import { useCurrencyConverterContext } from "../../contexts/CurrencyConverter/CurrencyConverterContext.js";
import { useLocalizationContext } from "../../contexts/Localization/LocalizationContext.js";
import { LanguageSelector } from "../LanguageSelector/LanguageSelector.js";
import { LiveCurrencies } from "../LiveCurrencies/LiveCurrencies.js";
import styles from "./Header.module.scss";

export function Header() {
  const { liveCurrencies } = useCurrencyConverterContext();
  const { localization, uiStrings } = useLocalizationContext();

  const handleLanguageChange = (language: string): void => {
    localization.setLocale(language);
    window.location.reload();
  };

  return (
    <header className={styles.header}>
      <div className={styles.liveCurrencies}>
        <LiveCurrencies currencies={liveCurrencies} />
      </div>
      <LanguageSelector
        languages={uiStrings.language}
        selectedLanguage={localization.getLocale()}
        onLanguageChange={handleLanguageChange}
      />
    </header>
  );
}
