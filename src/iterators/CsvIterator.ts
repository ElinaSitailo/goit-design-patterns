import { readFileSync } from "node:fs";
import type { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private readonly data: UserData[];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf8");
    this.data = parseCsvRows(content).slice(1).map(row => {
      if (row.length !== 4) {
        throw new Error("Expected four fields in each CSV user record");
      }
      const [id, name, email, phone] = row;
      return { id: Number(id), name, email, phone };
    });
  }

  *[Symbol.iterator](): IterableIterator<UserData> {
    yield* this.data;
  }
}

function parseCsvRows(content: string): string[][] {
  // Match one field and its delimiter at the current position.
  const fieldPattern = /(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r\n|[\r\n]|$)/y;
  fieldPattern.lastIndex = content.startsWith("\uFEFF") ? 1 : 0;

  const rows: string[][] = [];
  let row: string[] = [];
  let separator = "";

  while (fieldPattern.lastIndex < content.length || separator === ",") {
    const field = fieldPattern.exec(content);
    if (!field) {
      throw new Error("Invalid CSV field");
    }

    const [, quoted, unquoted, delimiter] = field;
    row.push(quoted === undefined ? unquoted : quoted.replace(/""/g, '"'));
    separator = delimiter;

    if (separator !== ",") {
      if (row.length > 1 || field[0] !== separator) {
        rows.push(row);
      }
      row = [];
    }
  }

  return rows;
}
