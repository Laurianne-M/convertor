import {describe, expect, test, vi} from "vitest";
import {TestData} from "@convertor/shared/model/testing/TestData.js";
import ExchangeRatesServiceImpl from "../ExchangeRatesServiceImpl.js";
import type {ExchangeRateSuccessResponse} from
  "@convertor/shared/model/ExchangeRateSuccessResponse.js";
import type EnvironmentService from "../../Environment/EnvironmentService.js";
import type FirestoreService from "../../Firestore/FirestoreService.js";

describe("ExchangeRatesServiceImpl", () => {
  test("fetches and stores successful rates under their date", async () => {
    const successData = TestData.responses.success as
      ExchangeRateSuccessResponse;
    const fetch = vi.fn().mockResolvedValue(
      Response.json(successData, {status: 200})
    );
    const create = vi.fn().mockResolvedValue(successData.date);
    const service = new ExchangeRatesServiceImpl({
      fetch,
      environmentService: {
        getExchangeRatesURL: () => "https://example.test/latest",
      } as EnvironmentService,
      firestoreService: {create} as unknown as FirestoreService,
    });

    await expect(service.fetchAndStoreExchangeRates())
      .resolves.toEqual(successData);

    expect(fetch).toHaveBeenCalledWith("https://example.test/latest");
    expect(create).toHaveBeenCalledWith(
      "exchangeRates",
      successData,
      successData.date
    );
  });

  test("stores successful rates for multiple dates", async () => {
    const data = [
      TestData.responses.successOlder,
      TestData.responses.success,
      TestData.responses.successNewer,
    ] as ExchangeRateSuccessResponse[];
    const fetch = vi.fn();
    data.forEach((response) => {
      fetch.mockResolvedValueOnce(Response.json(response, {status: 200}));
    });
    const storedRates = new Map<string, ExchangeRateSuccessResponse>();
    const create = vi.fn().mockImplementation(
      (_collectionName, rates, documentId) => {
        storedRates.set(documentId, rates);
        return Promise.resolve(documentId);
      }
    );
    const service = new ExchangeRatesServiceImpl({
      fetch,
      environmentService: {
        getExchangeRatesURL: () => "https://example.test/latest",
      } as EnvironmentService,
      firestoreService: {create} as unknown as FirestoreService,
    });

    for (let index = 0; index < data.length; index += 1) {
      await service.fetchAndStoreExchangeRates();
    }

    expect([...storedRates.keys()]).toEqual(data.map(({date}) => date));
    expect([...storedRates.values()]).toEqual(data);
    expect(create).toHaveBeenCalledTimes(data.length);
  });

  test("does not store an unsuccessful exchange-rate response", async () => {
    const fetch = vi.fn().mockResolvedValue(
      Response.json(TestData.responses.unauthorized, {status: 401})
    );
    const create = vi.fn();
    const service = new ExchangeRatesServiceImpl({
      fetch,
      environmentService: {
        getExchangeRatesURL: () => "https://example.test/latest",
      } as EnvironmentService,
      firestoreService: {create} as unknown as FirestoreService,
    });

    await expect(service.fetchAndStoreExchangeRates()).rejects.toThrow();
    expect(create).not.toHaveBeenCalled();
  });
});
