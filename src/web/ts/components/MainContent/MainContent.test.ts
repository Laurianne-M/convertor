import { describe, expect, test } from "vitest";
import { MainContent } from "./MainContent.js";

describe("MainContent", () => {
  test("renders the localized title and converter", () => {
    const content = MainContent({
      subtitle: [{ id: "currencyConvertor", label: "Currency Convertor" }]
    });

    expect(content.tagName).toBe("MAIN");
    expect(content.querySelector("#subtitleContainer")?.tagName).toBe("H1");
    expect(content.querySelector("#currencyConvertor")?.textContent).toBe("Currency Convertor");
    expect(content.querySelector(".conversion-container")).not.toBeNull();
  });
});
