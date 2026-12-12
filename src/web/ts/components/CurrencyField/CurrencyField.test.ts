import { describe, expect, test } from "vitest";
import { CurrencyField } from "./CurrencyField.js";

describe("CurrencyField", () => {
  test("renders the amount input and currency select in the requested row", () => {
    const field = CurrencyField({
      className: "base-currency",
      inputId: "amountFromFirstInput",
      selectId: "baseCurrency"
    });
    const input = field.querySelector<HTMLInputElement>("input");

    expect(field.className).toBe("base-currency");
    expect(input?.id).toBe("amountFromFirstInput");
    expect(input?.type).toBe("number");
    expect(input?.autocomplete).toBe("off");
    expect(field.querySelector("#baseCurrency")?.tagName).toBe("SELECT");
  });
});
