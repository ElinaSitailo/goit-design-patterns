import { DataExporter } from "./DataExporter";
import { writeExportFile } from "../data/exportFiles";

export class CsvExporter extends DataExporter {
  protected render(): string {
    const header = "id,name,email,phone";
    const rows = this.data.map(({ id, name, email, phone }) =>
      [String(id), name, email, phone].map(escapeCsvField).join(",")
    );
    return [header, ...rows].join("\n");
  }

  protected save(): void {
    writeExportFile("csv", this.result);
  }
}

function escapeCsvField(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
