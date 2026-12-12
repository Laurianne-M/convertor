import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LiveCurrencies } from "./LiveCurrencies.js";

describe("LiveCurrencies", () => {
  test("renders each market label with its configured ID", () => {
    const markup = renderToStaticMarkup(
      <LiveCurrencies currencies={[
        { id: "gold", label: "Gold:" },
        { id: "silver", label: "Silver:" }
      ]} />
    );

    expect(markup).toContain("id=\"liveCurrenciesContainer\"");
    expect(markup).toContain("id=\"gold\">Gold:</a>");
    expect(markup).toContain("id=\"silver\">Silver:</a>");
  });
});
