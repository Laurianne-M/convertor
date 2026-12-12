import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Converter } from "./Converter.js";
import styles from "./Converter.module.scss";

describe("Converter", () => {
  test("composes the two currency fields with a swap control", () => {
    const markup = renderToStaticMarkup(
      <Converter
        currencies={[{ code: "USD", name: "United States Dollar" }]}
        baseCurrency="USD"
        desiredCurrency="USD"
        amountFrom="1"
        amountTo="1"
        liveCurrencies={[]}
        error={null}
        onBaseCurrencyChange={() => undefined}
        onDesiredCurrencyChange={() => undefined}
        onAmountFromChange={() => undefined}
        onAmountToChange={() => undefined}
      />
    );

    expect(markup).toContain(`class="${styles.conversionContainer}"`);
    expect(markup).toContain(`class="${styles.converter}"`);
    expect(markup).toContain("id=\"amountFromFirstInput\"");
    expect(markup).toContain("id=\"baseCurrency\"");
    expect(markup).toContain("swap_vert");
    expect(markup).toContain("id=\"amountFromSecondInput\"");
    expect(markup).toContain("id=\"desiredCurrency\"");
  });
});
