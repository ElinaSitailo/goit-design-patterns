/**
 * Блок відображення заголовка резюме
 */

import { ResumeModel } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class HeaderBlock implements IBlock {
  constructor(private d: ResumeModel["header"]) {}

  /**
   * Рендеринг блоку заголовка
   *
   * TODO: Реалізуйте метод render(), який створює DOM-елементи
   * для відображення даних заголовка: ім'я, позиція та контактна інформація.
   */
  render(): HTMLElement {
    const header = document.createElement("header");
    header.className = "section header";
    
    header.innerHTML = `
      <h1>${this.d.fullName}</h1>
      <p class="title">${this.d.title}</p>
      <div class="contacts">
        ${this.d.contacts.email ? `<p>Email: ${this.d.contacts.email}</p>` : ""}
        ${this.d.contacts.phone ? `<p>Phone: ${this.d.contacts.phone}</p>` : ""}
        ${this.d.contacts.location ? `<p>Location: ${this.d.contacts.location}</p>` : ""}
      </div>
    `;

    return header;
  }
}
