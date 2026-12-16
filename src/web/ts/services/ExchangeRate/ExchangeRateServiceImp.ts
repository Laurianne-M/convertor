import type {ExchangeRateService} from "./ExchangeRateService";
import type {ExchangeRateAPIResponse} from
  "@convertor/shared/model/ExchangeRateAPIResponse.js";
import type {ExchangeRates} from "@convertor/shared/model/ExchangeRates.js";
import type { TimeProviderServiceImpl } from "../TimeProvider/TImeProviderServiceImp";
import { AppConstants } from "../../constants.js"
import type { StorageService } from "../Storage/StorageService";
import type { LoggerService } from "../Logger/LoggerService";
import type { EnvironmentServiceImpl } from "../Environment/EnvironmentServiceImpl";

interface ExchangeRateServiceImplDependencies {
  environment: EnvironmentServiceImpl;
  timeProvider: TimeProviderServiceImpl
  storage: StorageService
  fetch: (url: string) => Promise<Response>
  logger: LoggerService;
}

export class ExchangeRateServiceImp implements ExchangeRateService {
  private readonly dependencies: ExchangeRateServiceImplDependencies

  constructor(dependencies: ExchangeRateServiceImplDependencies) {
    this.dependencies = dependencies
  }

  private getDataFromLocalStorage = async () => {
    return this.dependencies.storage.get<{ jsonData: ExchangeRateAPIResponse; receivedAt: string }>('data');
  };

  private areDataOutdated = (receivedAt: string) => {

    if (!receivedAt || isNaN(this.dependencies.timeProvider.parseDate(receivedAt).getTime())) {
      return true;
    };

    // Take the actual date and remove 24 hours
    return this.dependencies.timeProvider.isOlderThan(
      this.dependencies.timeProvider.parseDate(receivedAt), 
      AppConstants.DAY_IN_MILLISECONDS
    );
  }

  public loadRates = async (): Promise<ExchangeRates> => {
    const data = await this.getDataFromLocalStorage();

    this.dependencies.logger.debug(`storage data: ${JSON.stringify(data)}`);

    if (!data || this.areDataOutdated(data && data.receivedAt)) {
       this.dependencies.logger.debug('fetching from API...');
      try {
        const url = this.dependencies.environment.getExchangeRatesURL();
        const res = await this.dependencies.fetch.call(window, url);
        const jsonData = await res.json();

        if (!jsonData?.rates) {
          throw new Error("Exchange rate API response did not include rates");
        }

        this.dependencies.storage.set(
          'data',
          {
            jsonData,
            receivedAt: this.dependencies.timeProvider.currentDate()
          }
        );

        return {
          rates: jsonData.rates,
          base: jsonData.base,
        };
      } catch (error) {
        this.dependencies.logger.warn(`Exchange rate API request failed: ${error}`);
        throw error;
      };
    };

    if (!("rates" in data.jsonData)) {
      throw new Error("Exchange rate API response did not include rates");
    }

    return {
      rates: data.jsonData.rates,
      base: data.jsonData.base,
    };
  };
};