import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MainContent } from "./MainContent.js";

describe("MainContent", () => {
  test("renders the localized title and converter", () => {
    const markup = renderToStaticMarkup(
      <MainContent
        subtitle={[{ id: "currencyConvertor", label: "Currency Convertor" }]}
        error={null}
      >
        <div className="conversion-container" />
      </MainContent>
    );

    expect(markup).toContain("<main>");
    expect(markup).toContain("id=\"subtitleContainer\"");
    expect(markup).toContain("id=\"currencyConvertor\">Currency Convertor</span>");
    expect(markup).toContain("class=\"conversion-container\"");
  });
});
