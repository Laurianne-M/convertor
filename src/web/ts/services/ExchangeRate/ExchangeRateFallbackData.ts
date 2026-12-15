import type {ExchangeRateSuccessResponse} from
  "@convertor/shared/model/ExchangeRateSuccessResponse.js";
import type { TimeProvider } from "../TimeProvider/TimeProviderService";
import { AppConstants } from "../../constants";

  export const fallbackData = (timeProvider: TimeProvider): ExchangeRateSuccessResponse => ({
    success: true,
    timestamp: timeProvider.currentDate().getTime(),
    base: AppConstants.currencyCodes.EUR,
    date: timeProvider.currentDate().toISOString().split('T')[0]?? '',
    rates: {
      USD: 1.09,
      EUR: 1,
      GBP: 0.86,
      JPY: 162.4,
      CAD: 1.48,
      AUD: 1.66,
      BTC: 0.000015,
      XAU: 0.00047,
      XAG: 0.038
    }
  })
