import { AbstractHandler } from "../AbstractHandler";
import { AccessLogRecord } from "../../models/DataRecord";

// IPv4 у форматі x.x.x.x: кожен октет 0–255, без зайвих ведучих нулів.
const IPV4 = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

/** Перевіряє, що ip є коректною IPv4-адресою. */
export class IpValidator extends AbstractHandler {
  protected process(record: AccessLogRecord): AccessLogRecord {
    const ip: unknown = record.ip;
    if (ip === undefined || ip === null) {
      throw new Error("Missing required field 'ip'");
    }
    if (typeof ip !== "string" || !IPV4.test(ip)) {
      throw new Error("Invalid ip");
    }
    return record;
  }
}
