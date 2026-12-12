import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ServiceContainerFake } from "../../services/ServiceContainer/ServiceContainerFake.js";
import {
  LocalizationProvider,
  useLocalizationContext
} from "./LocalizationContext.js";

function LocalizationConsumer() {
  const { localization, uiStrings } = useLocalizationContext();
  return <span>{`${localization.getLocale()}:${uiStrings.title}`}</span>;
}

describe("LocalizationContext", () => {
  test("provides the localization service and translated UI strings", () => {
    const container = new ServiceContainerFake();
    const markup = renderToStaticMarkup(
      <LocalizationProvider localization={container.localization}>
        <LocalizationConsumer />
      </LocalizationProvider>
    );

    expect(markup).toContain("<span>en:website_title</span>");
  });

  test("throws when used outside its provider", () => {
    expect(() => renderToStaticMarkup(<LocalizationConsumer />)).toThrow(
      "useLocalizationContext must be used within a LocalizationProvider"
    );
  });
});
