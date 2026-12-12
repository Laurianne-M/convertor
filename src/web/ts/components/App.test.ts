import { describe, expect, test, vi } from "vitest";
import { App } from "./App.js";

describe("App components", () => {
  test("renders the page structure and wires language selection", () => {
    const onLanguageChange = vi.fn();
    const app = App({
      liveCurrencies: [{ id: "gold", label: "Gold:" }],
      subtitle: [{ id: "currencyConvertor", label: "Currency Convertor" }],
      languages: [
        { id: "en", label: "English", flag: "🇺🇸", active: true },
        { id: "fr", label: "French", flag: "🇫🇷", active: false }
      ],
      selectedLanguage: "en",
      onLanguageChange
    });

    document.body.appendChild(app);

    expect(app.querySelector("header #gold")?.textContent).toBe("Gold:");
    expect(app.querySelector("main #currencyConvertor")?.textContent).toBe("Currency Convertor");
    expect(app.querySelector("#baseCurrency")).not.toBeNull();
    expect(app.querySelector("#desiredCurrency")).not.toBeNull();

    const languageSelect = app.querySelector<HTMLSelectElement>("#langSelect");
    expect(languageSelect?.value).toBe("en");
    if (!languageSelect) throw new Error("Language selector was not rendered");

    languageSelect.value = "fr";
    languageSelect.dispatchEvent(new Event("change"));
    expect(onLanguageChange).toHaveBeenCalledWith("fr");

    app.remove();
  });
});
