import type { LanguageOption } from "../../features/homepage/homepage.types.js";
import styles from "./LanguageSelector.module.scss";

type LanguageSelectorProps = {
  languages: LanguageOption[];
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
};

export function LanguageSelector({
  languages,
  selectedLanguage,
  onLanguageChange
}: LanguageSelectorProps) {
  return (
    <div className={styles.selector} id="langSelector">
      <select
        className={styles.select}
        id="langSelect"
        value={selectedLanguage}
        onChange={event => onLanguageChange(event.currentTarget.value)}
      >
        {languages.map(({ id, label, flag }) => (
          <option key={id} value={id}>
            {flag} {label}
          </option>
        ))}
      </select>
    </div>
  );
}
