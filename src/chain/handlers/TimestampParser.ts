import { AbstractHandler } from "../AbstractHandler";
import { BaseRecord } from "../../models/DataRecord";

// ISO 8601 з явною часовою зоною (Z або ±HH:MM), щоб уникнути залежності від локалі.
const ISO_8601 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

/** Перевіряє timestamp і приводить його до UTC-формату ISO (без мілісекунд). */
export class TimestampParser extends AbstractHandler {
  protected process(record: BaseRecord): BaseRecord {
    const raw: unknown = record.timestamp;
    if (raw === undefined || raw === null) {
      throw new Error("Missing required field 'timestamp'");
    }
    if (typeof raw !== "string" || !ISO_8601.test(raw)) {
      throw new Error("Invalid timestamp");
    }

    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) {
      throw new Error("Invalid timestamp");
    }

    return { ...record, timestamp: date.toISOString().replace(/\.\d{3}Z$/, "Z") };
  }
}
