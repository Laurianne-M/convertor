import { beforeEach, describe, expect, test, vi } from "vitest";
import { AppConstants } from "../../constants.js";
import { ServiceContainerFake } from "../../services/ServiceContainer/ServiceContainerFake.js";
import { useCurrencyConverter } from "./useCurrencyConverter.js";

describe("useCurrencyConverter", () => {
  let container: ServiceContainerFake;
  let baseCurrencySelect: HTMLSelectElement;
  let desiredCurrencySelect: HTMLSelectElement;
  let amountFromFirstCurrencyInput: HTMLInputElement;
  let amountFromSecondCurrencyInput: HTMLInputElement;

  beforeEach(() => {
    container = new ServiceContainerFake();
    baseCurrencySelect = document.createElement("select");
    desiredCurrencySelect = document.createElement("select");
    amountFromFirstCurrencyInput = document.createElement("input");
    amountFromSecondCurrencyInput = document.createElement("input");

    vi.spyOn(container.dom, "populateSelect").mockImplementation((select, currencies) => {
      Object.values(currencies).forEach(({ code, name }) => {
        const option = document.createElement("option");
        option.value = code;
        option.textContent = name;
        select.appendChild(option);
      });
    });

    document.body.innerHTML = `
      <span id="gold">Gold:</span>
      <span id="silver">Silver:</span>
      <span id="btc">Bitcoin:</span>
    `;
  });

  test("loads rates, initializes values, handles edits, and detaches listeners", async () => {
    const loadRates = vi.spyOn(container.exchangeRateService, "loadRates");
    const currencyConverter = useCurrencyConverter({
      container,
      elements: {
        baseCurrencySelect,
        desiredCurrencySelect,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput
      }
    });
    await currencyConverter.initialize();
    await currencyConverter.initialize();

    expect(loadRates).toHaveBeenCalledOnce();
    expect(amountFromFirstCurrencyInput.value).toBe("1");
    expect(desiredCurrencySelect.value).toBe(AppConstants.currencyCodes.EUR);

    baseCurrencySelect.value = AppConstants.currencyCodes.EUR;
    baseCurrencySelect.dispatchEvent(new Event("change"));
    await Promise.resolve();
    desiredCurrencySelect.value = AppConstants.currencyCodes.USD;
    desiredCurrencySelect.dispatchEvent(new Event("change"));
    await Promise.resolve();
    amountFromFirstCurrencyInput.value = "100";
    amountFromFirstCurrencyInput.dispatchEvent(new Event("input"));
    expect(amountFromSecondCurrencyInput.value).toBe("110.00");

    desiredCurrencySelect.value = AppConstants.currencyCodes.CAD;
    desiredCurrencySelect.dispatchEvent(new Event("change"));
    await Promise.resolve();
    amountFromSecondCurrencyInput.value = "148";
    amountFromSecondCurrencyInput.dispatchEvent(new Event("input"));
    expect(amountFromFirstCurrencyInput.value).toBe("100.00");

    currencyConverter.dispose();
    amountFromFirstCurrencyInput.value = "200";
    amountFromFirstCurrencyInput.dispatchEvent(new Event("input"));
    expect(amountFromSecondCurrencyInput.value).toBe("148");
  });

  test("ignores a second edit while an update is in progress", async () => {
    const currencyConverter = useCurrencyConverter({
      container,
      elements: {
        baseCurrencySelect,
        desiredCurrencySelect,
        amountFromFirstCurrencyInput,
        amountFromSecondCurrencyInput
      }
    });
    await currencyConverter.initialize();

    baseCurrencySelect.value = AppConstants.currencyCodes.EUR;
    desiredCurrencySelect.value = AppConstants.currencyCodes.USD;
    amountFromFirstCurrencyInput.value = "100";
    amountFromFirstCurrencyInput.dispatchEvent(new Event("input"));
    amountFromFirstCurrencyInput.value = "200";
    amountFromFirstCurrencyInput.dispatchEvent(new Event("input"));

    expect(amountFromSecondCurrencyInput.value).toBe("110.00");
  });
});
