/**
 * Блок відображення освіти в резюме
 */

import { Education } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class EducationBlock implements IBlock {
  constructor(private d: Education[]) {}

  /**
   * Рендеринг блоку освіти
   *
   * TODO: Реалізуйте метод для відображення інформації про освіту
   */
  render(): HTMLElement {
    const el = document.createElement("section");
    el.className = "section education";
    el.innerHTML = "<h2>Education</h2>";

    this.d.forEach((edu) => {
      const div = document.createElement("div");
      div.className = "education-item";
      div.innerHTML = `<h3>${edu.degree} in ${edu.field}</h3><p>${edu.institution} (${edu.graduation})</p>`;
      el.appendChild(div);
    });

    return el;
  }
}
