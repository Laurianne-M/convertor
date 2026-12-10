import {type NextFunction, type Request, type Response} from "express";
import {FieldPath} from "firebase-admin/firestore";
import {EXCHANGE_RATES_COLLECTION} from
  "../services/ExchangeRates/ExchangeRatesService.js";
import type FirestoreService from "../services/Firestore/FirestoreService.js";

/**
 * Returns exchange rates for the requested date, or the latest rates.
 * @param {Request} req The Express request.
 * @param {Response} res The Express response.
 * @param {NextFunction} next The Express error handler.
 */
const dailyExchangeRates = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const requestedDate = req.params.date || req.query.date;
  const date = typeof requestedDate === "string" ? requestedDate : undefined;
  const firestoreService: FirestoreService = req.app.locals.firestoreService;

  const rates = date === undefined ?
    firestoreService.query(
      EXCHANGE_RATES_COLLECTION,
      (collection) => collection
        .orderBy(FieldPath.documentId(), "desc")
        .limit(1)
    ).then((documents) => documents[0]) :
    firestoreService.read(EXCHANGE_RATES_COLLECTION, date);

  rates.then((data) => {
    if (data === undefined) {
      res.status(404).json({
        success: false,
        error: date === undefined ?
          "Latest exchange rates not found" :
          `Exchange rates not found for ${date}`,
      });
      return;
    }

    res.json(data);
  })
    .catch(next);
};

export default dailyExchangeRates;
