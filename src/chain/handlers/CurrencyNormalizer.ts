import { AbstractHandler } from "../AbstractHandler";
import { TransactionRecord } from "../../models/DataRecord";

// Код валюти за ISO 4217: рівно три латинські літери.
const CURRENCY_CODE = /^[A-Za-z]{3}$/;

/** Перевіряє формат ISO-коду валюти та приводить його до верхнього регістру. */
export class CurrencyNormalizer extends AbstractHandler {
  protected process(record: TransactionRecord): TransactionRecord {
    const raw: unknown = record.currency;
    if (raw === undefined || raw === null) {
      throw new Error("Missing required field 'currency'");
    }
    if (typeof raw !== "string" || !CURRENCY_CODE.test(raw.trim())) {
      throw new Error("Invalid currency");
    }
    return { ...record, currency: raw.trim().toUpperCase() };
  }
}
