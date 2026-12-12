import { describe, expect, test, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LanguageSelector } from "./LanguageSelector.js";
import styles from "./LanguageSelector.module.scss";

describe("LanguageSelector", () => {
  test("renders available languages and reports the selected language", () => {
    const onLanguageChange = vi.fn();
    const markup = renderToStaticMarkup(
      <LanguageSelector
        languages={[
          { id: "en", label: "English", flag: "🇺🇸", active: true },
          { id: "fr", label: "French", flag: "🇫🇷", active: false }
        ]}
        selectedLanguage="en"
        onLanguageChange={onLanguageChange}
      />
    );

    expect(markup).toContain(`class="${styles.selector}"`);
    expect(markup).toContain("🇺🇸 English");
    expect(markup).toContain("🇫🇷 French");
    expect(markup).toContain("selected");
    expect(onLanguageChange).not.toHaveBeenCalled();
  });
});
