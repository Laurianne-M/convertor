import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LiveCurrencies } from "./LiveCurrencies.js";
import styles from "./LiveCurrencies.module.scss";

describe("LiveCurrencies", () => {
  test("renders each market label with its configured ID", () => {
    const markup = renderToStaticMarkup(
      <LiveCurrencies currencies={[
        { id: "gold", label: "Gold:" },
        { id: "silver", label: "Silver:" }
      ]} />
    );

    expect(markup).toContain(`class="${styles.currencies}" id="liveCurrenciesContainer"`);
    expect(markup).toContain(`class="${styles.currency} ${styles.gold}" id="gold">Gold:</a>`);
    expect(markup).toContain(`class="${styles.currency} ${styles.silver}" id="silver">Silver:</a>`);
  });
});
