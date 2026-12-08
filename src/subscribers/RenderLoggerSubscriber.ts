import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class RenderLoggerSubscriber implements RenderEventSubscriber {
    update(context: RenderContext): void {
        let info = "";
        if (context.type === 'Section') {
            info = `("${context.content}", level ${context.level})`;
        } else if (context.type === 'List') {
            info = `(${context.items?.length} items)`;
        } else {
            info = `(${context.content.length} chars)`;
        }
        
        console.log(`[Log] Rendered ${context.type} ${info}`);
    }
}
