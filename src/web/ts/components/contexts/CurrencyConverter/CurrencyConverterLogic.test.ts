import { beforeEach, describe, expect, test, vi } from "vitest";
import {
  convertCurrency,
  formatLiveCurrencies
} from "./CurrencyConverterContext.js";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import type { ConvertOperation } from "../../../models/ConvertOperation.js";

const conversionCases: Array<{ operation: ConvertOperation; expected: number }> = [
  {
    operation: {
      amount: 569,
      fromSelectBaseCurrency: "USD",
      toSelectDesiredCurrency: "USD",
      rates: { EUR: 1.1, USD: 0 },
      base: "EUR"
    },
    expected: 569
  },
  {
    operation: {
      amount: 569,
      fromSelectBaseCurrency: "USD",
      toSelectDesiredCurrency: "EUR",
      rates: { EUR: 1.1, USD: 0 },
      base: "EUR"
    },
    expected: 0
  },
  {
    operation: {
      amount: 500,
      fromSelectBaseCurrency: "CAD",
      toSelectDesiredCurrency: "EUR",
      rates: { EUR: 1.5, CAD: 2 },
      base: "EUR"
    },
    expected: 250
  },
  {
    operation: {
      amount: 500,
      fromSelectBaseCurrency: "EUR",
      toSelectDesiredCurrency: "USD",
      rates: { USD: 1.5 },
      base: "EUR"
    },
    expected: 750
  },
  {
    operation: {
      amount: 100,
      fromSelectBaseCurrency: "USD",
      toSelectDesiredCurrency: "EUR",
      rates: { EUR: 2, USD: 2 },
      base: "EUR"
    },
    expected: 50
  }
];

describe("currency conversion helpers", () => {
  let container: ServiceContainerFake;

  beforeEach(() => {
    container = new ServiceContainerFake();
  });

  test("formats live market prices", () => {
    const result = formatLiveCurrencies(
      [{ id: "btc", label: "Bitcoin:" }],
      { USD: 1.09, BTC: 0.000015 },
      container.logger
    );

    expect(result).toEqual([{ id: "btc", label: "Bitcoin: $72,666.67" }]);
  });

  test("returns an error when the USD rate is missing or zero", () => {
    expect(() => formatLiveCurrencies([], { USD: 0 }, container.logger))
      .toThrow("USD rate is missing or zero");
  });

  test("logs and alerts when a live market rate is zero or missing", () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => undefined);

    const result = formatLiveCurrencies(
      [{ id: "btc", label: "Bitcoin:" }],
      { USD: 1.09, BTC: 0 },
      container.logger
    );

    expect(result[0]?.label).toBe("Bitcoin:");
    expect(container.logger.logs).toContainEqual({
      level: "warn",
      value: "an error occured while charging the navbar"
    });
    expect(alertSpy).toHaveBeenCalledWith("an error occured while charging the navbar");
    alertSpy.mockRestore();
  });

  test("leaves unrecognized market items unchanged", () => {
    const result = formatLiveCurrencies(
      [{ id: "unknown", label: "Unknown:" }],
      { USD: 1 },
      container.logger
    );

    expect(result).toEqual([{ id: "unknown", label: "Unknown:" }]);
  });

  test.each(conversionCases)("converts currencies to the expected amount", ({ operation, expected }) => {
    expect(convertCurrency(operation)).toBe(expected);
  });
});
