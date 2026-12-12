import { beforeEach, describe, expect, test, vi } from "vitest";
import { act } from "react";
import { AppConstants } from "../../../constants.js";
import { Converter } from "../../partials/Converter/Converter.js";
import { CurrencyConverterProvider } from "./CurrencyConverterContext.js";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { renderReact } from "../../../tests/renderReact.js";

const liveCurrencies = [
  { id: "gold", label: "Gold:" },
  { id: "silver", label: "Silver:" },
  { id: "btc", label: "Bitcoin:" }
];

describe("CurrencyConverterContext", () => {
  let container: ServiceContainerFake;

  beforeEach(() => {
    container = new ServiceContainerFake();
  });

  function ConverterHarness() {
    return (
      <CurrencyConverterProvider
        container={container}
        locale={container.localization.getLocale()}
        initialLiveCurrencies={liveCurrencies}
      >
        <Converter />
      </CurrencyConverterProvider>
    );
  }

  function setValue(element: HTMLInputElement | HTMLSelectElement, value: string): void {
    const prototype = element instanceof HTMLInputElement
      ? HTMLInputElement.prototype
      : HTMLSelectElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
    setter?.call(element, value);
    element.dispatchEvent(new Event(element instanceof HTMLInputElement ? "input" : "change", {
      bubbles: true
    }));
  }

  test("loads rates and converts edits in either direction", async () => {
    const loadRates = vi.spyOn(container.exchangeRateService, "loadRates");
    const rendered = await renderReact(<ConverterHarness />);
    const baseCurrencySelect = rendered.container.querySelector<HTMLSelectElement>("#baseCurrency");
    const desiredCurrencySelect = rendered.container.querySelector<HTMLSelectElement>("#desiredCurrency");
    const amountFromFirstCurrencyInput = rendered.container.querySelector<HTMLInputElement>("#amountFromFirstInput");
    const amountFromSecondCurrencyInput = rendered.container.querySelector<HTMLInputElement>("#amountFromSecondInput");

    expect(baseCurrencySelect).not.toBeNull();
    expect(desiredCurrencySelect).not.toBeNull();
    expect(amountFromFirstCurrencyInput).not.toBeNull();
    expect(amountFromSecondCurrencyInput).not.toBeNull();
    expect(loadRates).toHaveBeenCalledOnce();

    if (!baseCurrencySelect || !desiredCurrencySelect || !amountFromFirstCurrencyInput || !amountFromSecondCurrencyInput) {
      throw new Error("Converter fields were not rendered");
    }

    expect(amountFromFirstCurrencyInput.value).toBe("1");
    expect(baseCurrencySelect.value).toBe(AppConstants.currencyCodes.USD);
    expect(desiredCurrencySelect.value).toBe(AppConstants.currencyCodes.EUR);

    await act(async () => {
      setValue(baseCurrencySelect, AppConstants.currencyCodes.EUR);
      setValue(desiredCurrencySelect, AppConstants.currencyCodes.USD);
    });
    await act(async () => {
      setValue(amountFromFirstCurrencyInput, "100");
    });
    expect(amountFromSecondCurrencyInput.value).toBe("110.00");

    await act(async () => {
      setValue(desiredCurrencySelect, AppConstants.currencyCodes.CAD);
    });
    await act(async () => {
      setValue(amountFromSecondCurrencyInput, "100");
    });
    expect(amountFromFirstCurrencyInput.value).toBe("67.57");

    await rendered.unmount();
  });

  test("alerts on negative base amounts and leaves the converted amount unchanged", async () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => undefined);
    const rendered = await renderReact(<ConverterHarness />);
    const amountFromFirstCurrencyInput = rendered.container.querySelector<HTMLInputElement>("#amountFromFirstInput");
    const amountFromSecondCurrencyInput = rendered.container.querySelector<HTMLInputElement>("#amountFromSecondInput");

    if (!amountFromFirstCurrencyInput || !amountFromSecondCurrencyInput) {
      throw new Error("Converter inputs were not rendered");
    }

    const convertedAmount = amountFromSecondCurrencyInput.value;
    await act(async () => {
      setValue(amountFromFirstCurrencyInput, "-10");
    });

    expect(alertSpy).toHaveBeenCalledOnce();
    expect(amountFromFirstCurrencyInput.value).toBe("-10");
    expect(amountFromSecondCurrencyInput.value).toBe(convertedAmount);

    alertSpy.mockRestore();
    await rendered.unmount();
  });
});
