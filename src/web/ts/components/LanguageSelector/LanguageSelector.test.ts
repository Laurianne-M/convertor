import { describe, expect, test, vi } from "vitest";
import { LanguageSelector } from "./LanguageSelector.js";

describe("LanguageSelector", () => {
  test("renders available languages and reports the selected language", () => {
    const onLanguageChange = vi.fn();
    const selector = LanguageSelector({
      languages: [
        { id: "en", label: "English", flag: "🇺🇸", active: true },
        { id: "fr", label: "French", flag: "🇫🇷", active: false }
      ],
      selectedLanguage: "en",
      onLanguageChange
    });
    const select = selector.querySelector<HTMLSelectElement>("select");

    expect(selector.className).toBe("lang-selector");
    expect(select?.options).toHaveLength(2);
    expect(select?.options[1]?.textContent).toBe("🇫🇷 French");

    if (!select) throw new Error("Language select was not rendered");
    select.value = "fr";
    select.dispatchEvent(new Event("change"));
    expect(onLanguageChange).toHaveBeenCalledWith("fr");
  });
});
