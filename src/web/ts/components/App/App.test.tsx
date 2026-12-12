import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ServiceContainerFake } from "../../services/ServiceContainer/ServiceContainerFake.js";
import headerStyles from "../Header/Header.module.scss";
import { App } from "./App.js";

describe("App components", () => {
  test("renders the localized page shell and converter controls", () => {
    const markup = renderToStaticMarkup(<App container={new ServiceContainerFake()} />);

    expect(markup).toContain(`<header class="${headerStyles.header}">`);
    expect(markup).toContain("id=\"gold\"");
    expect(markup).toContain("id=\"currencyConvertor\"");
    expect(markup).toContain("id=\"baseCurrency\"");
    expect(markup).toContain("id=\"desiredCurrency\"");
    expect(markup).toContain("id=\"langSelect\"");
  });
});
