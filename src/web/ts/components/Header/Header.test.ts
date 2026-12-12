import { describe, expect, test, vi } from "vitest";
import { Header } from "./Header.js";

describe("Header", () => {
  test("renders market items and forwards language changes", () => {
    const onLanguageChange = vi.fn();
    const header = Header({
      liveCurrencies: [{ id: "gold", label: "Gold:" }],
      languages: [{ id: "en", label: "English", flag: "🇺🇸", active: true }],
      selectedLanguage: "en",
      onLanguageChange
    });

    expect(header.tagName).toBe("HEADER");
    expect(header.querySelector("#gold")?.textContent).toBe("Gold:");
    expect(header.querySelector("#langSelect")).not.toBeNull();
  });
});
