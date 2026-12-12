import { describe, expect, test, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { act } from "react";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { renderReact } from "../../../tests/renderReact.js";
import headerStyles from "../../partials/Header/Header.module.scss";
import { HomePage } from "./HomePage.js";

describe("HomePage", () => {
  test("renders the localized page shell and converter controls", () => {
    const markup = renderToStaticMarkup(<HomePage container={new ServiceContainerFake()} />);

    expect(markup).toContain(`<header class="${headerStyles.header}">`);
    expect(markup).toContain("id=\"gold\"");
    expect(markup).toContain("id=\"currencyConvertor\"");
    expect(markup).toContain("id=\"baseCurrency\"");
    expect(markup).toContain("id=\"desiredCurrency\"");
    expect(markup).toContain("id=\"langSelect\"");
  });

  test("changes language in place without reloading the app", async () => {
    const container = new ServiceContainerFake();
    vi.spyOn(container.localization, "t").mockImplementation(
      key => `${container.localization.getLocale()}:${key}`
    );
    const rendered = await renderReact(<HomePage container={container} />);
    const languageSelect = rendered.container.querySelector<HTMLSelectElement>("#langSelect");
    const baseCurrencySelect = rendered.container.querySelector<HTMLSelectElement>("#baseCurrency");

    if (!languageSelect || !baseCurrencySelect) {
      throw new Error("Home page selectors were not rendered");
    }

    const setValue = Object.getOwnPropertyDescriptor(
      HTMLSelectElement.prototype,
      "value"
    )?.set;
    setValue?.call(languageSelect, "fr");

    await act(async () => {
      languageSelect.dispatchEvent(new Event("change", { bubbles: true }));
    });

    expect(container.localization.getLocale()).toBe("fr");
    expect(languageSelect.value).toBe("fr");
    expect(baseCurrencySelect.options[0]?.textContent).toBe("fr:symbols_currency_label_usd");
    expect(rendered.container.querySelector("#subtitleContainer")).not.toBeNull();
    await rendered.unmount();
  });
});
