import * as fs from "fs/promises";
import * as path from "path";
import { DataRecord, RecordType } from "../models/DataRecord";
import { AccessLogWriter } from "./writers/AccessLogWriter";
import { TransactionWriter } from "./writers/TransactionWriter";
import { ErrorLogWriter } from "./writers/ErrorLogWriter";
import { RejectedWriter } from "./writers/RejectedWriter";

/** Контракт writer-а: накопичує запис у пам'яті, а у finalize() записує файл. */
export interface RecordWriter {
  write(record: DataRecord): void;
  finalize(): Promise<void>;
}

/**
 * Посередник (Mediator): єдина точка, через яку результати потрапляють до збереження.
 * Обробники й ланцюги не знають про файли; writer-и не знають одне про одного.
 * Файли пишуться лише в finalize(), після обробки всіх записів.
 */
export class ProcessingMediator {
  private readonly accessLogs: AccessLogWriter;
  private readonly transactions: TransactionWriter;
  private readonly errors: ErrorLogWriter;
  private readonly rejected: RejectedWriter;
  private readonly routes: Record<RecordType, RecordWriter>;

  constructor(private readonly outputDir: string) {
    this.accessLogs = new AccessLogWriter(path.join(outputDir, "access_logs.json"));
    this.transactions = new TransactionWriter(path.join(outputDir, "transactions.csv"));
    this.errors = new ErrorLogWriter(path.join(outputDir, "errors.jsonl"));
    this.rejected = new RejectedWriter(path.join(outputDir, "rejected.jsonl"));

    // Record<RecordType, ...> змушує компілятор вимагати writer для кожного типу.
    this.routes = {
      access_log: this.accessLogs,
      transaction: this.transactions,
      system_error: this.errors,
    };
  }

  onSuccess(record: DataRecord): void {
    this.routes[record.type].write(record);
  }

  onRejected(original: DataRecord, error: string): void {
    this.rejected.write(original, error);
  }

  async finalize(): Promise<void> {
    await fs.mkdir(this.outputDir, { recursive: true });
    await Promise.all([
      this.accessLogs.finalize(),
      this.transactions.finalize(),
      this.errors.finalize(),
      this.rejected.finalize(),
    ]);
  }
}
