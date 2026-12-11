import express, {type Express} from "express";
import ExchangeRatesServiceImpl
  from "../services/ExchangeRates/ExchangeRatesServiceImpl.js";
import {catchAll} from "../middleware/ErrorHandling.js";
import health from "../middleware/Health.js";
import exchangeRateProxy from "../middleware/ExchangeRateProxy.js";
import EnvironmentServiceImpl
  from "../services/Environment/EnvironmentServiceImpl.js";
import {getApp, getApps, initializeApp}
  from "firebase-admin/app";
import {getFirestore} from "firebase-admin/firestore";
import FirestoreServiceImpl
  from "../services/Firestore/FirestoreServiceImpl.js";
import dailyExchangeRates from "../middleware/DailyExchangeRates.js";
import swaggerUi from "swagger-ui-express";
import openapiSpecification from "../openapi.js";

const routes: Express = express();
const environmentService = new EnvironmentServiceImpl();
const firebaseApp = getApps().some((app) => app.name === "[DEFAULT]") ?
  getApp() : initializeApp({
    projectId: process.env.GCLOUD_PROJECT ?? "convertor-2b5dd",
  });
const firestoreService = new FirestoreServiceImpl(getFirestore(firebaseApp));

routes.locals.environmentService = environmentService;
routes.locals.firestoreService = firestoreService;
routes.locals.exchangeRatesService = new ExchangeRatesServiceImpl({
  fetch,
  environmentService,
  firestoreService,
});

/**
 * @openapi
 * /v1/latest:
 *   get:
 *     tags: [Exchange rates]
 *     summary: Get the latest exchange rates from the upstream provider
 *     responses:
 *       200:
 *         description: Latest exchange rates
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRates"
 *       400:
 *         description: The upstream API key is missing
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRateError"
 *       401:
 *         description: The upstream API key is invalid
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRateError"
 *       500:
 *         description: The upstream request failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRateError"
 */
routes.get("/v1/latest", exchangeRateProxy);

/**
 * @openapi
 * /v2/daily/{date}:
 *   get:
 *     tags: [Exchange rates]
 *     summary: Get exchange rates for a date
 *     parameters:
 *       - in: path
 *         name: date
 *         required: true
 *         description: Date in YYYY-MM-DD format
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Exchange rates for the requested date
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRates"
 *       404:
 *         description: No exchange rates are stored for the requested date
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/DailyRatesNotFound"
 *       500:
 *         description: An internal error occurred
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRateError"
 */
routes.get("/v2/daily/:date", dailyExchangeRates);

/**
 * @openapi
 * /v2/daily:
 *   get:
 *     tags: [Exchange rates]
 *     summary: Get exchange rates for a date or the current UTC date
 *     parameters:
 *       - in: query
 *         name: date
 *         required: false
 *         description: Date in YYYY-MM-DD format; defaults to current UTC date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Exchange rates for the requested date
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRates"
 *       404:
 *         description: No exchange rates are stored for the requested date
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/DailyRatesNotFound"
 *       500:
 *         description: An internal error occurred
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRateError"
 */
routes.get("/v2/daily", dailyExchangeRates);

/**
 * @openapi
 * /v2/latest:
 *   get:
 *     tags: [Exchange rates]
 *     summary: Get the latest stored exchange rates
 *     description: Returns rates stored for the current UTC date.
 *     responses:
 *       200:
 *         description: Latest stored exchange rates
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRates"
 *       404:
 *         description: No exchange rates are stored for the current UTC date
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/DailyRatesNotFound"
 *       500:
 *         description: An internal error occurred
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ExchangeRateError"
 */
routes.get("/v2/latest", dailyExchangeRates);

/**
 * @openapi
 * /health:
 *   get:
 *     tags: [Health]
 *     summary: Check API health
 *     responses:
 *       200:
 *         description: The API is healthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Health"
 */
routes.get("/health", health);

routes.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpecification));
routes.use(catchAll);

export default routes;
