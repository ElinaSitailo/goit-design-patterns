import { AbstractHandler } from "../AbstractHandler";
import { TimestampParser } from "../handlers/TimestampParser";
import { UserIdValidator } from "../handlers/UserIdValidator";
import { IpValidator } from "../handlers/IpValidator";

/** Ланцюг для access_log: timestamp → userId → ip. */
export function buildAccessLogChain(): AbstractHandler {
  const ts = new TimestampParser();
  const user = new UserIdValidator();
  const ip = new IpValidator();
  ts.setNext(user).setNext(ip);
  return ts;
}
