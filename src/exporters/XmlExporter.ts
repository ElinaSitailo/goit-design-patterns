import { XMLBuilder } from "fast-xml-parser";
import { writeExportFile } from "../data/exportFiles";
import { DataExporter } from "./DataExporter";

export class XmlExporter extends DataExporter {
  protected render(): string {
    const builder = new XMLBuilder({ format: true });
    const usersXml = builder.build({ users: { user: this.data } }) as string;
    // XML parsers normalize literal carriage returns to line feeds.
    const body = usersXml.replace(/\r/g, "&#13;").trimEnd();
    return `<?xml version="1.0" encoding="UTF-8"?>\n${body}`;
  }

  protected afterRender(): void {
    this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected save(): void {
    writeExportFile("xml", this.result);
  }
}
