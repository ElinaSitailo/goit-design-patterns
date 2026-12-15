import { ResumeImporter } from "../importer/ResumeImporter";

/**
 * Фасад: єдина точка входу.
 */
export class ResumePage {
  async init(jsonPath: string): Promise<void> {
    try {
      const data = await this.fetchData(jsonPath);
      const importer = new ResumeImporter(data);
      importer.import();
    } catch (e) {
      console.error(e);
      document.getElementById("resume-content")!.innerHTML = `<p>Error: ${e}</p>`;
    }
  }

  private async fetchData(path: string): Promise<unknown> {
    const response = await fetch(path);
    if (!response.ok) throw new Error("Failed to load resume data");
    return await response.json();
  }
}
