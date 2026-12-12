import { describe, expect, test } from "vitest";
import { Converter } from "./Converter.js";

describe("Converter", () => {
  test("composes the two currency fields with a swap control", () => {
    const converter = Converter();

    expect(converter.className).toBe("conversion-container");
    expect(converter.querySelector(".container")?.children).toHaveLength(3);
    expect(converter.querySelector("#amountFromFirstInput")).not.toBeNull();
    expect(converter.querySelector("#baseCurrency")).not.toBeNull();
    expect(converter.querySelector(".swap-btn")).not.toBeNull();
    expect(converter.querySelector("#amountFromSecondInput")).not.toBeNull();
    expect(converter.querySelector("#desiredCurrency")).not.toBeNull();
  });
});
