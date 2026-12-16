// @vitest-environment jsdom
/// <reference types="vitest/globals" />
import { describe, test, beforeEach, expect } from "vitest";
import { JSDOM } from 'jsdom';
import { ExchangeRateServiceImp as ExchangeRateServiceImpl } from "../ExchangeRateServiceImp";
import { StorageServiceFake } from "../../Storage/StorageServiceFake";
import { LoggerServiceFake } from "../../Logger/LoggerServiceFake";
import { FakeFetch, FakeErrorFetch } from "../FakeFetch";
import { TimeProviderServiceFake } from "../../TimeProvider/TimeProviderServiceFake";
import { EnvironmentServiceFake } from "../../Environment/EnvironmentServiceFake";

const dom = new JSDOM('', { url: 'http://localhost' });
global.localStorage = dom.window.localStorage;

const fakeTimeProvider = new TimeProviderServiceFake({
  currentDate: new Date('2026-03-24')
})
let fakeFetch: FakeFetch;

const limitFetch = new FakeFetch({
  error: true,
  message: 'monthly limit reached'
})

const errorFetch = new FakeErrorFetch();


const localStorage = new StorageServiceFake();
const fakeLogger = new LoggerServiceFake();
const fakeEnvironment = new EnvironmentServiceFake();

describe('exchangeRateService', () => {
  let exchangeRateService: ExchangeRateServiceImpl;

  beforeEach(() => {
    fakeFetch = new FakeFetch({
      success: true,
      timestamp: fakeTimeProvider.currentDate().getTime(),
      date: fakeTimeProvider.currentDate().toISOString().split('T')[0] ?? '',
      base: 'EUR',
      rates: { USD: 1.6, CAD: 1.9 }
    });

    exchangeRateService = new ExchangeRateServiceImpl({
      fetch: fakeFetch.fetch,
      timeProvider: fakeTimeProvider,
      storage: localStorage,
      logger: fakeLogger,
      environment: fakeEnvironment,
    });
    localStorage.clear();
  });

  test("should cached data from localStorage without fetching again", async () => {
    await exchangeRateService.loadRates();

    await exchangeRateService.loadRates();

    expect(fakeFetch.callCount).toBe(1);
  });

  test("should fetch and caching new data if they are outdated", async () => {
    fakeTimeProvider.overrides.isOlderThan = true

    const mockedData = {
      jsonData: {
        rates: { CAD: 1.4, USD: 1.5 },
        base: "EUR"
      },
      receivedAt: new Date('2026-03-20')
    };

    localStorage.set("data", mockedData);

    await exchangeRateService.loadRates();

    expect(fakeFetch.callCount).toBe(1);
  });

  test('should return the data if data exist and are not outdated', async () => {

    const mockedData = {
      jsonData: {
        rates: { CAD: 1.9, USD: 1.6 },
        base: "EUR" 
      },
        receivedAt: new Date('2026-03-24')
    };

    localStorage.set("data", mockedData);

    const result = await exchangeRateService.loadRates();
    const localStorageData = { rates: { CAD: 1.9, USD: 1.6 }, base: "EUR" };

    expect(result).toEqual(expect.objectContaining(localStorageData));
  });

  test('throws when cached API data is an error response', async () => {
    fakeTimeProvider.overrides.isOlderThan = false;
    localStorage.set("data", {
      jsonData: {
        success: false,
        error: { code: 401, type: "invalid_access_key" }
      },
      receivedAt: fakeTimeProvider.currentDate()
    });

    await expect(exchangeRateService.loadRates())
      .rejects.toThrow("Exchange rate API response did not include rates");
  });

  test('should fetch new data if data do not exist or are outdaded', async () => {
  fakeFetch = new FakeFetch({
    success: true,
    timestamp: fakeTimeProvider.currentDate().getTime(),
    date: fakeTimeProvider.currentDate().toISOString().split('T')[0] ?? '',
    base: 'EUR',
    rates: { CAD: 1.4, USD: 1.5 }
  });

  exchangeRateService = new ExchangeRateServiceImpl({
    fetch: fakeFetch.fetch,
    timeProvider: fakeTimeProvider,
    storage: localStorage,
    logger: fakeLogger,
    environment: fakeEnvironment,
  });

  const result = await exchangeRateService.loadRates();

  expect(result).toEqual(expect.objectContaining({ 
    rates: { CAD: 1.4, USD: 1.5 }, 
    base: "EUR" 
  }));
  });

  test('throws when the API returns an error instead of rates', async () => {
    // Given: An ExchangeRateService that has reached its API quota
    exchangeRateService = new ExchangeRateServiceImpl({
      fetch: limitFetch.fetch,
      timeProvider: fakeTimeProvider,
      storage: localStorage,
      logger: fakeLogger,
      environment: fakeEnvironment
    })

    await expect(exchangeRateService.loadRates())
      .rejects.toThrow("Exchange rate API response did not include rates");
  });

  test('throws the network error if fetching rates fails', async () => {
    exchangeRateService = new ExchangeRateServiceImpl({
      fetch: errorFetch.fetch,
      timeProvider: fakeTimeProvider,
      storage: localStorage,
      logger: fakeLogger,
      environment: fakeEnvironment,
    });

    await expect(exchangeRateService.loadRates())
      .rejects.toThrow("network failure");
  });
});