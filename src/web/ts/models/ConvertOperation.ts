/**
 * Describes the inputs required to convert an amount between currencies.
 */
export type ConvertOperation = {
  /** Amount to convert. */

  amount: number;

  /** Currency selected as the conversion source. */

  fromSelectBaseCurrency: string;

  /** Currency selected as the conversion destination. */

  toSelectDesiredCurrency: string;

  /** Exchange rates keyed by currency code. */

  rates: Record<string, number>;

  /** Currency code used as the base for the supplied rates. */

  base: string;
};
