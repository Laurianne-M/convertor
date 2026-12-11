import type {ExchangeRateAPIResponse} from "../ExchangeRateAPIResponse.js";
import type {ExchangeRateErrorResponse} from
  "../ExchangeRateErrorResponse.js";
import type {ExchangeRateSuccessResponse} from
  "../ExchangeRateSuccessResponse.js";

/**
 * Mock API responses used for testing different exchange rate scenario paths.
 */
export interface TestResponses {
  /**
   * Response representing a successful exchange rate query (status 200).
   */
  success: ExchangeRateAPIResponse;

  /** Response representing a successful rate query for an earlier date. */
  successOlder: ExchangeRateSuccessResponse;

  /** Response representing a successful rate query for a later date. */
  successNewer: ExchangeRateSuccessResponse;

  /**
   * Response representing an internal server or network failure (status 500).
   */
  internalError: ExchangeRateErrorResponse;

  /**
   *  Response representing an invalid API key error (status 401).
   */
  unauthorized: ExchangeRateErrorResponse;

  /**
   * Response representing an error caused by missing parameters (status 400).
   */
  missingParameter: ExchangeRateErrorResponse;
}
