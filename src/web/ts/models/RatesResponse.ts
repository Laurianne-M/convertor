/**
 * Describes exchange rates returned by the rate service.
 */
export type RatesResponse = {
  /** Exchange rates keyed by currency code. */

  rates: Record<string, number>;

  /** Currency code used as the base for the supplied rates. */

  base: string;
};
