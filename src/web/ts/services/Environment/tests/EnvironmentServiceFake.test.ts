import { describe, test, expect } from "vitest";
import { EnvironmentServiceFake } from "../EnvironmentServiceFake";
import { BuildMode } from "../EnvironmentService";
import { TEST_DATA } from "../../../tests/TestData";

describe("EnvironmentServiceFake", () => {
  test("returns default fake environment values", () => {
    const fakeService = new EnvironmentServiceFake();

    expect(fakeService.getEnvironment()).toEqual({
      exchangeRatesURL: TEST_DATA.DEFAULT_EXCHANGE_RATES_URL,
      buildMode: BuildMode.Test
    });
  });

  test("allows overriding the exchange rates URL and build mode", () => {
    const customURL = "https://custom-api.example.com/v1/latest";
    const fakeService = new EnvironmentServiceFake(customURL, BuildMode.Prod);

    expect(fakeService.getEnvironment()).toEqual({
      exchangeRatesURL: customURL,
      buildMode: BuildMode.Prod
    });

    fakeService.environment.exchangeRatesURL = "https://updated-api.example.com";
    expect(fakeService.getEnvironment().exchangeRatesURL).toBe("https://updated-api.example.com");
  });
});