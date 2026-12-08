import { BaseRenderer } from "./BaseRenderer";

export class HTMLRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    return `<h${level}>${this.escape(text)}</h${level}>`;
  }
  renderParagraph(text: string): string {
    return `<p>${this.escape(text)}</p>`;
  }
  renderList(items: string[]): string {
    return `<ul>${items.map(item => `<li>${this.escape(item)}</li>`).join("")}</ul>`;
  }
}
