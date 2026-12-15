/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */

import { Experience } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

export class ExperienceBlock implements IBlock {
  constructor(private d: Experience[]) {}

  /**
   * Рендеринг блоку досвіду роботи
   *
   * TODO: Реалізуйте метод render(), який створює DOM-елементи для секції досвіду
   * та використовує патерн Composite для рендерингу проєктів всередині цієї секції.
   */
  render(): HTMLElement {
    const container = document.createElement("section");
    container.className = "section experience";
    container.innerHTML = "<h2>Experience</h2>";

    this.d.forEach((exp) => {
      const expDiv = document.createElement("div");
      expDiv.className = "experience-item";
      expDiv.innerHTML = `<h3>${exp.position} @ ${exp.company}</h3><p>${exp.start} - ${exp.end}</p>`;
      
      const projectsDiv = document.createElement("div");
      projectsDiv.className = "projects";
      
      exp.projects.forEach((p) => {
        let block: IBlock = new ProjectBlock(p);
        
        if (p.isRecent) {
          block = new HighlightDecorator(block);
        }
        
        projectsDiv.appendChild(block.render());
      });
      
      expDiv.appendChild(projectsDiv);
      container.appendChild(expDiv);
    });

    return container;
  }
}
