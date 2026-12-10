import { DataExporter } from "./DataExporter";
import { writeExportFile } from "../data/exportFiles";

export class JsonExporter extends DataExporter {
  protected render(): string {
    return JSON.stringify(this.data, null, 2);
  }

  protected save(): void {
    writeExportFile("json", this.result);
  }
}
