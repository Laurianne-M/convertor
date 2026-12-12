import { describe, expect, test } from "vitest";
import { LiveCurrencies } from "./LiveCurrencies.js";

describe("LiveCurrencies", () => {
  test("renders each market label with its configured ID", () => {
    const currencies = LiveCurrencies({
      currencies: [
        { id: "gold", label: "Gold:" },
        { id: "silver", label: "Silver:" }
      ]
    });

    expect(currencies.id).toBe("liveCurrenciesContainer");
    expect(currencies.className).toBe("currencies");
    expect(currencies.querySelector("#gold")?.textContent).toBe("Gold:");
    expect(currencies.querySelector("#silver")?.textContent).toBe("Silver:");
  });
});
