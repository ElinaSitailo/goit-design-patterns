import * as fs from "fs/promises";
import { TransactionRecord } from "../../models/DataRecord";

const HEADER = "timestamp,amount,currency";

/** Зберігає оброблені transaction-записи у CSV-таблицю. */
export class TransactionWriter {
  private readonly rows: string[] = [];

  constructor(private readonly filePath: string) {}

  write(record: TransactionRecord): void {
    // amount після AmountParser є числом; виводимо з двома знаками після коми.
    const amount = Number(record.amount).toFixed(2);
    this.rows.push([record.timestamp, amount, record.currency].join(","));
  }

  async finalize(): Promise<void> {
    const lines = [HEADER, ...this.rows];
    await fs.writeFile(this.filePath, lines.join("\n") + "\n", "utf-8");
  }
}
