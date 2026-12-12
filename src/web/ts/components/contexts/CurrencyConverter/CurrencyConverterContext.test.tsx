import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AppConstants } from "../../../constants.js";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import {
  CurrencyConverterProvider,
  useCurrencyConverterContext
} from "./CurrencyConverterContext.js";

function CurrencyConverterConsumer() {
  const { amountFrom, baseCurrency } = useCurrencyConverterContext();
  return <span>{`${amountFrom}:${baseCurrency}`}</span>;
}

describe("CurrencyConverterContext", () => {
  test("provides the converter state to descendants", () => {
    const container = new ServiceContainerFake();
    const initialLiveCurrencies = AppConstants.getUIStrings(container.localization).liveCurrencies;
    const markup = renderToStaticMarkup(
      <CurrencyConverterProvider
        container={container}
        locale={container.localization.getLocale()}
        initialLiveCurrencies={initialLiveCurrencies}
      >
        <CurrencyConverterConsumer />
      </CurrencyConverterProvider>
    );

    expect(markup).toContain("<span>1:USD</span>");
  });

  test("throws when used outside its provider", () => {
    expect(() => renderToStaticMarkup(<CurrencyConverterConsumer />)).toThrow(
      "useCurrencyConverterContext must be used within a CurrencyConverterProvider"
    );
  });
});
