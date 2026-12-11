import {describe, expect, test} from "vitest";
import request from "supertest";
import routes from "../routes.js";
import openapiSpecification from "../../openapi.js";

describe("API documentation", () => {
  test("documents every Express endpoint with the Firebase function base path",
    () => {
      expect(openapiSpecification).toMatchObject({
        openapi: "3.0.3",
        servers: [
          {url: "/api", description: "Firebase HTTPS function"},
        ],
      });

      const endpoints = [
        "/health",
        "/v1/latest",
        "/v2/daily",
        "/v2/daily/{date}",
        "/v2/latest",
      ];
      endpoints.forEach((endpoint) => {
        expect(openapiSpecification).toHaveProperty(
          ["paths", endpoint, "get"]
        );
      });
    });

  test("serves Swagger UI at /docs", async () => {
    const response = await request(routes).get("/docs/");

    expect(response.status).toBe(200);
    expect(response.text).toContain("swagger-ui");
  });
});
