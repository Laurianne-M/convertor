import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ServiceContainer } from "../../../services/ServiceContainer/ServiceContainer.js";
import { ServiceContainerFake } from "../../../services/ServiceContainer/ServiceContainerFake.js";
import { ServiceProvider, useServiceContext } from "./ServiceContext.js";

function ServiceConsumer({ onServices }: { onServices: (services: ServiceContainer) => void }) {
  onServices(useServiceContext());
  return null;
}

describe("ServiceContext", () => {
  test("provides the complete service container object", () => {
    const container = new ServiceContainerFake();
    let providedServices: ServiceContainer | undefined;
    renderToStaticMarkup(
      <ServiceProvider container={container}>
        <ServiceConsumer onServices={services => { providedServices = services; }} />
      </ServiceProvider>
    );

    expect(providedServices).toBe(container);
  });

  test("throws when used outside its provider", () => {
    expect(() => renderToStaticMarkup(<ServiceConsumer onServices={() => undefined} />)).toThrow(
      "useServiceContext must be used within a ServiceProvider"
    );
  });
});
