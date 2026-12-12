import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CurrencyField } from "./CurrencyField.js";

describe("CurrencyField", () => {
  test("renders the amount input and currency select in the requested row", () => {
    const markup = renderToStaticMarkup(
      <CurrencyField
        className="base-currency"
        inputId="amountFromFirstInput"
        selectId="baseCurrency"
        amount="1"
        currency="USD"
        currencies={[{ code: "USD", name: "United States Dollar" }]}
        onAmountChange={() => undefined}
        onCurrencyChange={() => undefined}
        amountLabel="Base amount"
      />
    );

    expect(markup).toContain("class=\"base-currency\"");
    expect(markup).toContain("id=\"amountFromFirstInput\"");
    expect(markup).toContain("type=\"number\"");
    expect(markup).toContain("autoComplete=\"off\"");
    expect(markup).toContain("id=\"baseCurrency\"");
    expect(markup).toContain("United States Dollar");
  });
});
