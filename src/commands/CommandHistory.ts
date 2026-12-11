import type { Command } from './Command';

export class CommandHistory {
  private readonly commands: Command[] = [];
  private currentIndex = -1;

  executeCommand(command: Command): void {
    command.execute();
    this.commands.splice(this.currentIndex + 1);
    this.commands.push(command);
    this.currentIndex++;
  }

  undo(): void {
    if (this.currentIndex >= 0) {
      this.commands[this.currentIndex].undo();
      this.currentIndex--;
    }
  }

  redo(): void {
    const nextIndex = this.currentIndex + 1;
    if (nextIndex < this.commands.length) {
      this.commands[nextIndex].redo();
      this.currentIndex = nextIndex;
    }
  }
}
