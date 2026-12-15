import {beforeEach, describe, expect, test, vi} from "vitest";
import {FieldPath} from "firebase-admin/firestore";
import request from "supertest";
import routes from "../routes.js";
import {TestData} from "@convertor/shared/model/testing/TestData.js";

describe("Firestore-backed exchange-rate routes", () => {
  const read = vi.fn();
  const query = vi.fn();
  const orderBy = vi.fn().mockReturnThis();
  const limit = vi.fn().mockReturnThis();
  const collection = {orderBy, limit};
  const storedRates = [
    TestData.responses.successOlder,
    TestData.responses.successNewer,
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    read.mockResolvedValue(TestData.responses.success);
    query.mockImplementation((_collectionName, buildQuery) => {
      buildQuery(collection);
      return Promise.resolve(
        storedRates
          .slice()
          .sort((left, right) => right.date.localeCompare(left.date))
          .slice(0, 1)
      );
    });
    routes.locals.firestoreService = {read, query};
  });

  test("returns rates for a date in the path", async () => {
    const response = await request(routes).get("/v2/daily/2026-08-19");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(TestData.responses.success);
    expect(read).toHaveBeenCalledWith("exchangeRates", "2026-08-19");
  });

  test("returns rates for a date in the query string", async () => {
    const response = await request(routes)
      .get("/v2/daily")
      .query({date: "2026-08-19"});

    expect(response.status).toBe(200);
    expect(read).toHaveBeenCalledWith("exchangeRates", "2026-08-19");
  });

  test("returns the latest rates for /v2/latest", async () => {
    const response = await request(routes).get("/v2/latest");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(TestData.responses.successNewer);
    expect(query).toHaveBeenCalledWith(
      "exchangeRates",
      expect.any(Function)
    );
    expect(orderBy).toHaveBeenCalledWith(FieldPath.documentId(), "desc");
    expect(limit).toHaveBeenCalledWith(1);
    expect(read).not.toHaveBeenCalled();
  });

  test("returns the latest rates for /v2/daily without a date", async () => {
    const response = await request(routes).get("/v2/daily");

    expect(response.status).toBe(200);
    expect(query).toHaveBeenCalledWith(
      "exchangeRates",
      expect.any(Function)
    );
  });

  test("returns 404 when no rates exist for the requested date", async () => {
    read.mockResolvedValue(undefined);
    query.mockResolvedValue([]);

    const response = await request(routes).get("/v2/daily/2026-08-19");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      error: "Exchange rates not found for 2026-08-19",
    });
  });

  test(
    "returns the latest rates when the requested date is missing",
    async () => {
      read.mockResolvedValue(undefined);

      const response = await request(routes).get("/v2/daily/2026-08-21");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(TestData.responses.successNewer);
      expect(read).toHaveBeenCalledWith("exchangeRates", "2026-08-21");
      expect(query).toHaveBeenCalledWith(
        "exchangeRates",
        expect.any(Function)
      );
    }
  );

  test("returns 404 when there are no exchange rates", async () => {
    query.mockResolvedValue([]);

    const response = await request(routes).get("/v2/latest");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      error: "Latest exchange rates not found",
    });
  });
});
