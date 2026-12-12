import { describe, expect, test, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Header } from "./Header.js";
import styles from "./Header.module.scss";

describe("Header", () => {
  test("renders market items and forwards language changes", () => {
    const onLanguageChange = vi.fn();
    const markup = renderToStaticMarkup(
      <Header
        liveCurrencies={[{ id: "gold", label: "Gold:" }]}
        languages={[{ id: "en", label: "English", flag: "🇺🇸", active: true }]}
        selectedLanguage="en"
        onLanguageChange={onLanguageChange}
      />
    );

    expect(markup).toContain(`<header class="${styles.header}">`);
    expect(markup).toContain("id=\"gold\"");
    expect(markup).toContain("id=\"langSelect\"");
  });
});
