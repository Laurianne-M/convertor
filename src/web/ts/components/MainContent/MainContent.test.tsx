import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MainContent } from "./MainContent.js";
import styles from "./MainContent.module.scss";

describe("MainContent", () => {
  test("renders the localized title and converter", () => {
    const markup = renderToStaticMarkup(
      <MainContent
        subtitle={[{ id: "currencyConvertor", label: "Currency Convertor" }]}
        error={null}
      >
        <div data-testid="converter" />
      </MainContent>
    );

    expect(markup).toContain(`<main class="${styles.main}">`);
    expect(markup).toContain(`class="${styles.title}"`);
    expect(markup).toContain("id=\"subtitleContainer\"");
    expect(markup).toContain("id=\"currencyConvertor\">Currency Convertor</span>");
    expect(markup).toContain("data-testid=\"converter\"");
  });
});
