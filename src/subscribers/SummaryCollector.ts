import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class SummaryCollector implements RenderEventSubscriber {
    private counts = { Section: 0, Paragraph: 0, List: 0 };

    update(context: RenderContext): void {
        this.counts[context.type]++;
    }

    printSummary(): void {
        console.log(`[Summary] Rendered ${this.counts.Section} sections, ${this.counts.Paragraph} paragraphs, ${this.counts.List} lists`);
    }
}
