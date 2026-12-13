import * as fs from "fs/promises";
import { AccessLogRecord } from "../../models/DataRecord";

interface AccessLogEntry {
  timestamp: string;
  userId: string;
  ip: string;
}

/** Зберігає оброблені access_log-записи масивом JSON-об'єктів. */
export class AccessLogWriter {
  private readonly entries: AccessLogEntry[] = [];

  constructor(private readonly filePath: string) {}

  write(record: AccessLogRecord): void {
    this.entries.push({ timestamp: record.timestamp, userId: record.userId, ip: record.ip });
  }

  async finalize(): Promise<void> {
    await fs.writeFile(this.filePath, JSON.stringify(this.entries, null, 2), "utf-8");
  }
}
