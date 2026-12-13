import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord } from "../../models/DataRecord";

const ALLOWED_LEVELS: readonly string[] = ["info", "warning", "critical"];

/** Перевіряє, що level належить до дозволеної множини значень. */
export class LevelValidator extends AbstractHandler {
  protected process(record: SystemErrorRecord): SystemErrorRecord {
    const raw: unknown = record.level;
    if (raw === undefined || raw === null) {
      throw new Error("Missing required field 'level'");
    }
    if (typeof raw !== "string" || !ALLOWED_LEVELS.includes(raw)) {
      throw new Error("Invalid level");
    }
    return record;
  }
}
