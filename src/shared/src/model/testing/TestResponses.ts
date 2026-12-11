export interface TestExchangeRateSuccessResponse {
  success: true;
  timestamp: number;
  date: string;
  base: string;
  rates: Record<string, number>;
}

export interface TestExchangeRateErrorResponse {
  success: false;
  error: {
    code: number;
    type: string;
    info?: string;
  };
}

/**
 * Mock API responses used for testing different exchange rate scenario paths.
 */
export interface TestResponses {
  /**
   * Response representing a successful exchange rate query (status 200).
   */
  success: TestExchangeRateSuccessResponse | TestExchangeRateErrorResponse;

  /** Response representing a successful rate query for an earlier date. */
  successOlder: TestExchangeRateSuccessResponse;

  /** Response representing a successful rate query for a later date. */
  successNewer: TestExchangeRateSuccessResponse;

  /**
   * Response representing an internal server or network failure (status 500).
   */
  internalError: TestExchangeRateErrorResponse;

  /**
   *  Response representing an invalid API key error (status 401).
   */
  unauthorized: TestExchangeRateErrorResponse;

  /**
   * Response representing an error caused by missing parameters (status 400).
   */
  missingParameter: TestExchangeRateErrorResponse;
}
