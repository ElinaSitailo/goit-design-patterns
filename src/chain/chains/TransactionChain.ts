import { AbstractHandler } from "../AbstractHandler";
import { TimestampParser } from "../handlers/TimestampParser";
import { AmountParser } from "../handlers/AmountParser";
import { CurrencyNormalizer } from "../handlers/CurrencyNormalizer";

/** Ланцюг для transaction: timestamp → amount → currency. */
export function buildTransactionChain(): AbstractHandler {
  const ts = new TimestampParser();
  const amount = new AmountParser();
  const currency = new CurrencyNormalizer();
  ts.setNext(amount).setNext(currency);
  return ts;
}
