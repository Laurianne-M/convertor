import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CurrencyConverterProvider } from "../../contexts/CurrencyConverter/CurrencyConverterContext.js";
import { LocalizationProvider } from "../../contexts/Localization/LocalizationContext.js";
import { ServiceProvider } from "../../contexts/Service/ServiceContext.js";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { MainContent } from "./MainContent.js";
import styles from "./MainContent.module.scss";

describe("MainContent", () => {
  test("renders the localized title and converter", () => {
    const container = new ServiceContainerFake();
    const markup = renderToStaticMarkup(
      <ServiceProvider container={container}>
        <LocalizationProvider>
          <CurrencyConverterProvider
            container={container}
            locale={container.localization.getLocale()}
            initialLiveCurrencies={[]}
          >
            <MainContent>
              <div data-testid="converter" />
            </MainContent>
          </CurrencyConverterProvider>
        </LocalizationProvider>
      </ServiceProvider>
    );

    expect(markup).toContain(`<main class="${styles.main}">`);
    expect(markup).toContain(`class="${styles.title}"`);
    expect(markup).toContain("id=\"subtitleContainer\"");
    expect(markup).toContain("id=\"currencyConvertor\">homepage_title</span>");
    expect(markup).toContain("data-testid=\"converter\"");
  });
});
