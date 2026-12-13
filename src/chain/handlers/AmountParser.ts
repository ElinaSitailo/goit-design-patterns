import { AbstractHandler } from "../AbstractHandler";
import { TransactionRecord } from "../../models/DataRecord";

// Число з необов'язковим знаком: "12", "-3.5", "+.5", "7."; відхиляються "1e3", "0x1F", "abc".
const NUMERIC = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

/** Переводить amount (рядок або число) у число. */
export class AmountParser extends AbstractHandler {
  protected process(record: TransactionRecord): TransactionRecord {
    const raw: unknown = record.amount;
    if (raw === undefined || raw === null) {
      throw new Error("Missing required field 'amount'");
    }

    let amount: number;
    if (typeof raw === "number") {
      amount = raw;
    } else if (typeof raw === "string" && NUMERIC.test(raw.trim())) {
      amount = Number(raw.trim());
    } else {
      throw new Error("Invalid amount");
    }

    if (!Number.isFinite(amount)) {
      throw new Error("Invalid amount");
    }
    return { ...record, amount };
  }
}
