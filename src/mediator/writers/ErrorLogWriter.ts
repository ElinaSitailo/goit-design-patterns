import * as fs from "fs/promises";
import { SystemErrorRecord } from "../../models/DataRecord";

/** Зберігає оброблені system_error-записи як JSON Lines (один об'єкт на рядок). */
export class ErrorLogWriter {
  private readonly lines: string[] = [];

  constructor(private readonly filePath: string) {}

  write(record: SystemErrorRecord): void {
    this.lines.push(
      JSON.stringify({ timestamp: record.timestamp, level: record.level, message: record.message })
    );
  }

  async finalize(): Promise<void> {
    await fs.writeFile(this.filePath, this.lines.map((line) => `${line}\n`).join(""), "utf-8");
  }
}
