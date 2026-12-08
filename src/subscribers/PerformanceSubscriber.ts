import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class PerformanceSubscriber implements RenderEventSubscriber {
    private totalTime = 0;

    update(context: RenderContext): void {
        if (context.renderTime !== undefined) {
            this.totalTime += context.renderTime;
        }
    }

    printPerformance(): void {
        console.log(`[Performance] Total render time: ${this.totalTime}ms`);
    }
}
