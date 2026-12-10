import { readFileSync } from "node:fs";
import { XMLParser } from "fast-xml-parser";
import type { UserData } from "../data/UserData";

type XmlUser = Omit<UserData, "id"> & { id: string };

export class XmlIterator implements Iterable<UserData> {
  private readonly data: UserData[];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf8");
    const parser = new XMLParser({
      isArray: (_tagName, path) => path === "users.user",
      parseTagValue: false,
      trimValues: false,
      htmlEntities: true,
    });
    const { users }: { users?: { user?: XmlUser[] } | string } = parser.parse(content);
    const records = typeof users === "object" ? users.user ?? [] : [];
    this.data = records.map(({ id, name, email, phone }) => ({
      id: Number(id),
      name,
      email,
      phone,
    }));
  }

  *[Symbol.iterator](): IterableIterator<UserData> {
    for (const user of this.data) {
      yield { ...user };
    }
  }
}
