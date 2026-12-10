import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
  private data: UserData[];

  constructor(filePath: string) {
    const content = readFileSync(filePath, 'utf-8');
    const parser = new XMLParser();
    const jsonObj = parser.parse(content);
    this.data = Array.isArray(jsonObj.users.user) ? jsonObj.users.user : [jsonObj.users.user];
  }

  *[Symbol.iterator]() {
    for (const user of this.data) {
      yield {
        id: Number(user.id),
        name: user.name,
        email: user.email,
        phone: user.phone
      };
    }
  }
}
