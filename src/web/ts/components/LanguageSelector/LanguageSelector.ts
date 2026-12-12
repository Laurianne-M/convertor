import type { LanguageOption } from "../../features/homepage/homepage.types.js";

type LanguageSelectorProps = {
  languages: LanguageOption[];
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
};

export function LanguageSelector({
  languages,
  selectedLanguage,
  onLanguageChange
}: LanguageSelectorProps): HTMLElement {
  const container = document.createElement("div");
  container.className = "lang-selector";
  container.id = "langSelector";

  const select = document.createElement("select");
  select.className = "lang-select";
  select.id = "langSelect";

  languages.forEach(({ id, label, flag }) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = `${flag} ${label}`;
    select.appendChild(option);
  });

  select.value = selectedLanguage;
  select.addEventListener("change", () => onLanguageChange(select.value));
  container.appendChild(select);

  return container;
}
