import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CurrencyConverterProvider } from "../../contexts/CurrencyConverter/CurrencyConverterContext.js";
import { LocalizationProvider } from "../../contexts/Localization/LocalizationContext.js";
import { ServiceProvider } from "../../contexts/Service/ServiceContext.js";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { Header } from "./Header.js";
import styles from "./Header.module.scss";

describe("Header", () => {
  test("renders market items and the localized language selector", () => {
    const container = new ServiceContainerFake();
    const markup = renderToStaticMarkup(
      <ServiceProvider container={container}>
        <LocalizationProvider>
          <CurrencyConverterProvider
            container={container}
            locale={container.localization.getLocale()}
            initialLiveCurrencies={[{ id: "gold", label: "Gold:" }]}
          >
            <Header />
          </CurrencyConverterProvider>
        </LocalizationProvider>
      </ServiceProvider>
    );

    expect(markup).toContain(`<header class="${styles.header}">`);
    expect(markup).toContain("id=\"gold\"");
    expect(markup).toContain("id=\"langSelect\"");
    expect(markup).toContain("value=\"en\" selected");
    expect(markup).toContain("lang_fr");
  });
});
