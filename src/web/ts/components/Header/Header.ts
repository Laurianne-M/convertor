import type { LanguageOption, UIStringItem } from "../../features/homepage/homepage.types.js";
import { LanguageSelector } from "../LanguageSelector/LanguageSelector.js";
import { LiveCurrencies } from "../LiveCurrencies/LiveCurrencies.js";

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
}: HeaderProps): HTMLElement {
  const header = document.createElement("header");

  const currencies = document.createElement("div");
  currencies.className = "live-currencies";
  currencies.appendChild(LiveCurrencies({ currencies: liveCurrencies }));

  header.append(
    currencies,
    LanguageSelector({ languages, selectedLanguage, onLanguageChange })
  );

  return header;
}
