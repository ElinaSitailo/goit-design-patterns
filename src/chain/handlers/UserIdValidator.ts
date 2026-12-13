import { AbstractHandler } from "../AbstractHandler";
import { AccessLogRecord } from "../../models/DataRecord";

/** Перевіряє, що userId є непорожнім рядком, і прибирає пробіли по краях. */
export class UserIdValidator extends AbstractHandler {
  protected process(record: AccessLogRecord): AccessLogRecord {
    const userId: unknown = record.userId;
    if (userId === undefined || userId === null) {
      throw new Error("Missing required field 'userId'");
    }
    if (typeof userId !== "string" || userId.trim() === "") {
      throw new Error("Invalid userId");
    }
    return { ...record, userId: userId.trim() };
  }
}
