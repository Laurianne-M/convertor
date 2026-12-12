import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CurrencyField } from "./CurrencyField.js";
import styles from "./CurrencyField.module.scss";

describe("CurrencyField", () => {
  test("renders the amount input and currency select in the requested row", () => {
    const markup = renderToStaticMarkup(
      <CurrencyField
        variant="baseCurrency"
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

    expect(markup).toContain(`class="${styles.baseCurrency}"`);
    expect(markup).toContain(`class="${styles.amount} ${styles.input}"`);
    expect(markup).toContain("id=\"amountFromFirstInput\"");
    expect(markup).toContain("type=\"number\"");
    expect(markup).toContain("autoComplete=\"off\"");
    expect(markup).toContain("id=\"baseCurrency\"");
    expect(markup).toContain("United States Dollar");
  });
});
