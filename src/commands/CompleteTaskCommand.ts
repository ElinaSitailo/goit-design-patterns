import type { TaskList } from '../models/TaskList';
import { AbstractCommand } from './AbstractCommand';

export class CompleteTaskCommand extends AbstractCommand {
  private previousCompleted?: boolean;

  constructor(
    private readonly taskList: TaskList,
    private readonly id: string,
    private readonly completed = true,
  ) {
    super();
  }

  execute(): void {
    this.previousCompleted = this.taskList.getTask(this.id)?.completed;
    this.taskList.completeTask(this.id, this.completed);
  }

  undo(): void {
    if (this.previousCompleted !== undefined) {
      this.taskList.completeTask(this.id, this.previousCompleted);
    }
  }
}
