/**
 * Блок відображення навичок резюме
 */

import { Skills } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SkillsBlock implements IBlock {
  constructor(private d: Skills) {}

  /**
   * Рендеринг блоку навичок
   *
   * TODO: Реалізуйте метод для відображення категорій навичок
   * та їх списків у вигляді HTML елементів
   */
  render(): HTMLElement {
    // Створюємо секцію
    const sec = document.createElement("section");
    sec.className = "section skills";
    sec.innerHTML = "<h2>Skills</h2>";

    // Створюємо список навичок, згрупований за категоріями
    Object.entries(this.d).forEach(([category, skills]) => {
      const catDiv = document.createElement("div");
      catDiv.className = "skill-category";

      const h3 = document.createElement("h3");
      h3.textContent = category.charAt(0).toUpperCase() + category.slice(1);
      catDiv.appendChild(h3);

      const ul = document.createElement("ul");
      skills.forEach((skill) => {
        const li = document.createElement("li");
        li.textContent = skill;
        ul.appendChild(li);
      });
      catDiv.appendChild(ul);

      sec.appendChild(catDiv);
    });

    return sec;
  }
}
