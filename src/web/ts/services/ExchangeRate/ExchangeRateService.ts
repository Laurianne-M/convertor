import type {ExchangeRates} from "@convertor/shared/model/ExchangeRates.js";

export interface ExchangeRateService {
  loadRates: () => Promise<ExchangeRates>
}