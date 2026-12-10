import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private data: UserData[];

  constructor(filePath: string) {
    const content = readFileSync(filePath, 'utf-8');
    const lines = content.trim().split('\n').slice(1);
    this.data = lines.map(line => {
      const [id, name, email, phone] = line.split(',');
      return { id: Number(id), name, email, phone };
    });
  }

  *[Symbol.iterator]() {
    for (const user of this.data) {
      yield user;
    }
  }
}
