/**
 * Конкретна реалізація імпортера резюме
 * Наслідується від AbstractImporter і реалізує абстрактні методи
 */

import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  /**
   * Перевіряє, чи відповідає JSON-об'єкт очікуваній структурі
   *
   * TODO: Реалізуйте валідацію JSON-даних резюме.
   * Перевірте наявність необхідних полів (header, summary, experience, education, skills)
   */
  protected validate(): void {
    const raw = this.raw as any;
    const required = ["header", "summary", "experience", "education", "skills"];
    for (const field of required) {
      if (!(field in raw)) {
        throw new Error(`Missing required block: ${field}`);
      }
    }
  }

  protected map(): ResumeModel {
    return this.raw as ResumeModel;
  }

  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content")!;
    root.innerHTML = "";
    const factory = new BlockFactory();
    
    const blocks: ("header" | "summary" | "experience" | "education" | "skills")[] = 
      ["header", "summary", "experience", "education", "skills"];

    blocks.forEach((type) => {
      const block = factory.createBlock(type, model);
      root.appendChild(block.render());
    });
  }
}
