import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CurrencyConverterProvider } from "../../contexts/CurrencyConverter/CurrencyConverterContext.js";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { Converter } from "./Converter.js";
import styles from "./Converter.module.scss";

describe("Converter", () => {
  test("composes the two currency fields with a swap control", () => {
    const container = new ServiceContainerFake();
    const markup = renderToStaticMarkup(
      <CurrencyConverterProvider
        container={container}
        locale={container.localization.getLocale()}
        initialLiveCurrencies={[]}
      >
        <Converter />
      </CurrencyConverterProvider>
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
