import type { LoggerService } from "../Logger/LoggerService";

/**
 * Dependencies required by EnvironmentServiceImpl.
 */
export interface EnvironmentServiceDependencies {
  /**
   * Logger service instance used for logging messages to the console
   */
  logger: LoggerService;
}

export enum BuildMode {
  Dev = "dev",
  Prod = "prod",
  Test = "test"
}

export type EnvironmentValues = {
  exchangeRatesURL: string;
  buildMode: BuildMode;
};

export function resolveBuildMode(mode: string): BuildMode {
  switch (mode) {
    case BuildMode.Dev:
    case "development":
      return BuildMode.Dev;
    case BuildMode.Prod:
    case "production":
      return BuildMode.Prod;
    case BuildMode.Test:
      return BuildMode.Test;
    default:
      throw new Error(`Unsupported build mode: ${mode}`);
  }
}

/**
 * The environment service interface.
 */
export interface EnvironmentService {
  /**
   * Returns the computed environment values for the application.
   */
  getEnvironment(): EnvironmentValues;
}