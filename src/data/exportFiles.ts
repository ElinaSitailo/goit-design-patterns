import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const exportDirectory = resolve(__dirname, "../../dist");

export const exportFiles = {
  csv: join(exportDirectory, "users.csv"),
  json: join(exportDirectory, "users.json"),
  xml: join(exportDirectory, "users.xml"),
};

export function writeExportFile(format: keyof typeof exportFiles, content: string): void {
  mkdirSync(exportDirectory, { recursive: true });
  writeFileSync(exportFiles[format], content, "utf8");
}
