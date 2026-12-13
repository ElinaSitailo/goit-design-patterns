import * as fs from "fs/promises";

/** Зберігає відхилені записи у rejected.jsonl: {"record": <оригінал>, "error": "<причина>"}. */
export class RejectedWriter {
  private readonly lines: string[] = [];

  constructor(private readonly filePath: string) {}

  write(record: unknown, error: string): void {
    this.lines.push(JSON.stringify({ record, error }));
  }

  async finalize(): Promise<void> {
    await fs.writeFile(this.filePath, this.lines.map((line) => `${line}\n`).join(""), "utf-8");
  }
}
