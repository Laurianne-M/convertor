import swaggerJsdoc from "swagger-jsdoc";
import {fileURLToPath} from "node:url";

const routeFiles = [
  fileURLToPath(new URL("./routes/*.js", import.meta.url)),
  fileURLToPath(new URL("./routes/*.ts", import.meta.url)),
];

const openapiSpecification = swaggerJsdoc({
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Convertor API",
      version: "1.0.0",
      description: "Exchange rates and API health endpoints.",
    },
    servers: [
      {
        url: "/api",
        description: "Firebase HTTPS function",
      },
    ],
    components: {
      schemas: {
        ExchangeRates: {
          type: "object",
          required: ["success", "timestamp", "base", "date", "rates"],
          properties: {
            success: {type: "boolean", example: true},
            timestamp: {type: "integer", format: "int64"},
            base: {type: "string", example: "EUR"},
            date: {type: "string", format: "date"},
            rates: {
              type: "object",
              additionalProperties: {type: "number"},
              example: {USD: 1.1, CAD: 1.5},
            },
          },
        },
        ExchangeRateError: {
          type: "object",
          required: ["success", "error"],
          properties: {
            success: {type: "boolean", example: false},
            error: {
              type: "object",
              required: ["code", "type", "info"],
              properties: {
                code: {type: "integer"},
                type: {type: "string"},
                info: {type: "string"},
              },
            },
          },
        },
        DailyRatesNotFound: {
          type: "object",
          required: ["success", "error"],
          properties: {
            success: {type: "boolean", example: false},
            error: {
              type: "string",
              example: "Exchange rates not found for 2026-08-19",
            },
          },
        },
        Health: {
          type: "object",
          required: ["message", "status"],
          properties: {
            message: {type: "string", example: "Ok"},
            status: {type: "integer", example: 200},
          },
        },
      },
    },
  },
  apis: routeFiles,
});

export default openapiSpecification;
