import type { LanguageOption, UIStringItem } from "../../features/homepage/homepage.types.js";
import { Header } from "../Header/Header.js";
import { MainContent } from "../MainContent/MainContent.js";

export type AppProps = {
  liveCurrencies: UIStringItem[];
  subtitle: UIStringItem[];
  languages: LanguageOption[];
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
};

export function App(props: AppProps): HTMLElement {
  const app = document.createElement("div");
  app.append(
    Header({
      liveCurrencies: props.liveCurrencies,
      languages: props.languages,
      selectedLanguage: props.selectedLanguage,
      onLanguageChange: props.onLanguageChange
    }),
    MainContent({ subtitle: props.subtitle })
  );
  return app;
}
