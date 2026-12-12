import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { BuildMode } from "../../../services/Environment/EnvironmentService.js";
import { EnvironmentProvider, useEnvironmentContext } from "./EnvironmentContext.js";
import { ServiceProvider } from "../Service/ServiceContext.js";

function EnvironmentConsumer() {
  const { exchangeRatesURL, buildMode } = useEnvironmentContext();
  return <span>{`${buildMode}:${exchangeRatesURL}`}</span>;
}

describe("EnvironmentContext", () => {
  test("provides the environment URL and build mode", () => {
    const container = new ServiceContainerFake();
    const markup = renderToStaticMarkup(
      <ServiceProvider container={container}>
        <EnvironmentProvider>
          <EnvironmentConsumer />
        </EnvironmentProvider>
      </ServiceProvider>
    );

    expect(markup).toContain(
      `<span>${BuildMode.Test}:${container.environment.getEnvironment().exchangeRatesURL}</span>`
    );
  });

  test("throws when used outside its provider", () => {
    expect(() => renderToStaticMarkup(<EnvironmentConsumer />)).toThrow(
      "useEnvironmentContext must be used within an EnvironmentProvider"
    );
  });
});
