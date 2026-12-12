import type { LanguageOption, UIStringItem } from "../../features/homepage/homepage.types.js";
import { LanguageSelector } from "../LanguageSelector/LanguageSelector.js";
import { LiveCurrencies } from "../LiveCurrencies/LiveCurrencies.js";
import styles from "./Header.module.scss";

type HeaderProps = {
  liveCurrencies: UIStringItem[];
  languages: LanguageOption[];
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
};

export function Header({
  liveCurrencies,
  languages,
  selectedLanguage,
  onLanguageChange
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.liveCurrencies}>
        <LiveCurrencies currencies={liveCurrencies} />
      </div>
      <LanguageSelector
        languages={languages}
        selectedLanguage={selectedLanguage}
        onLanguageChange={onLanguageChange}
      />
    </header>
  );
}
