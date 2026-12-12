import { beforeEach, describe, expect, test, vi } from "vitest";
import { EnvironmentServiceImpl } from "../EnvironmentServiceImpl";
import { BuildMode, resolveBuildMode } from "../EnvironmentService";
import { LoggerServiceFake } from "../../Logger/LoggerServiceFake";
import { TEST_DATA } from "../../../tests/TestData";

describe('EnvironmentServiceImpl', () => {
  let logger: LoggerServiceFake; 

  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
    logger = new LoggerServiceFake();
  });

  test('exposes the computed URL and build mode with valid environment variables', () => {
    vi.stubEnv("VITE_API_URL", TEST_DATA.VALID_API_BASE_URL);
    vi.stubEnv("VITE_EXCHANGE_RATES_API_KEY", TEST_DATA.VALID_API_KEY);

    const service = new EnvironmentServiceImpl({ logger });
    expect(service.getEnvironment()).toEqual({
      exchangeRatesURL: TEST_DATA.DEFAULT_EXCHANGE_RATES_URL,
      buildMode: BuildMode.Test
    });
  });

  test.each([
    ["dev", BuildMode.Dev],
    ["development", BuildMode.Dev],
    ["prod", BuildMode.Prod],
    ["production", BuildMode.Prod],
    ["test", BuildMode.Test]
  ])('converts the "%s" mode to its enum case', (mode, expectedMode) => {
    expect(resolveBuildMode(mode)).toBe(expectedMode);
  });

  test('throws for an unsupported build mode', () => {
    expect(() => resolveBuildMode("staging")).toThrow("Unsupported build mode: staging");
  });

  test('throws an error when VITE_API_URL is missing', () => {
    vi.stubEnv("VITE_API_URL", "");
    vi.stubEnv("VITE_EXCHANGE_RATES_API_KEY", TEST_DATA.VALID_API_KEY);

    expect(() =>  new EnvironmentServiceImpl({ logger })).toThrowError(
      "[Environment Service] Missing required environment variable: VITE_API_URL"
    );
  });

  test('throws an error when VITE_EXCHANGE_RATES_API_KEY is missing', () => {
    vi.stubEnv("VITE_API_URL", TEST_DATA.VALID_API_BASE_URL);
    vi.stubEnv("VITE_EXCHANGE_RATES_API_KEY", "");

    expect(() => new EnvironmentServiceImpl({ logger })).toThrowError(
      "[Environment Service] Missing required environment variable: VITE_EXCHANGE_RATES_API_KEY"
    );
  });

  test('logs and re-throws when VITE_API_URL is invalid', () => {
    vi.stubEnv("VITE_API_URL", "not-a-valid-url");
    vi.stubEnv("VITE_EXCHANGE_RATES_API_KEY", TEST_DATA.VALID_API_KEY);

    const errorSpy = vi.spyOn(logger, "error");

    expect(() => new EnvironmentServiceImpl({ logger })).toThrow();
    expect(errorSpy).toHaveBeenCalledOnce();
  });
});