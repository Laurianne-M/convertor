import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { act } from "react";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { renderReact } from "../../../tests/renderReact.js";
import { ServiceProvider } from "../Service/ServiceContext.js";
import {
  LocalizationProvider,
  useLocalizationContext
} from "./LocalizationContext.js";

function LocalizationConsumer() {
  const { locale, uiStrings } = useLocalizationContext();
  return <span>{`${locale}:${uiStrings.title}`}</span>;
}

function LocaleChangeConsumer() {
  const { locale, uiStrings, changeLocale } = useLocalizationContext();
  const frenchLabel = uiStrings.language.find(language => language.id === "fr")?.label;
  return <button onClick={() => changeLocale("fr")}>{`${locale}:${frenchLabel}`}</button>;
}

describe("LocalizationContext", () => {
  test("provides the localization service and translated UI strings", () => {
    const container = new ServiceContainerFake();
    const markup = renderToStaticMarkup(
      <ServiceProvider container={container}>
        <LocalizationProvider>
          <LocalizationConsumer />
        </LocalizationProvider>
      </ServiceProvider>
    );

    expect(markup).toContain("<span>en:website_title</span>");
  });

  test("throws when used outside its provider", () => {
    expect(() => renderToStaticMarkup(<LocalizationConsumer />)).toThrow(
      "useLocalizationContext must be used within a LocalizationProvider"
    );
  });

  test("updates the locale and UI strings without remounting", async () => {
    const container = new ServiceContainerFake();
    const rendered = await renderReact(
      <ServiceProvider container={container}>
        <LocalizationProvider>
          <LocaleChangeConsumer />
        </LocalizationProvider>
      </ServiceProvider>
    );
    const button = rendered.container.querySelector("button");

    if (!button) throw new Error("Locale change button was not rendered");

    await act(async () => {
      button.click();
    });

    expect(container.localization.getLocale()).toBe("fr");
    expect(button.textContent).toBe("fr:lang_fr");
    await rendered.unmount();
  });
});
