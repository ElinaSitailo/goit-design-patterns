import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord } from "../../models/DataRecord";

export const MAX_MESSAGE_LENGTH = 255;

/** Обрізає пробіли по краях і обмежує повідомлення MAX_MESSAGE_LENGTH символами. */
export class MessageTrimmer extends AbstractHandler {
  protected process(record: SystemErrorRecord): SystemErrorRecord {
    const raw: unknown = record.message;
    if (raw === undefined || raw === null) {
      throw new Error("Missing required field 'message'");
    }
    if (typeof raw !== "string") {
      throw new Error("Invalid message");
    }
    // Array.from рахує code points, тож емодзі не розрізається навпіл.
    const message = Array.from(raw.trim()).slice(0, MAX_MESSAGE_LENGTH).join("");
    return { ...record, message };
  }
}
