import type { Task } from '../models/Task';
import type { TaskList } from '../models/TaskList';
import { AbstractCommand } from './AbstractCommand';

export class RemoveTaskCommand extends AbstractCommand {
  private removedTask?: Task;
  private previousIndex = -1;

  constructor(private readonly taskList: TaskList, private readonly id: string) {
    super();
  }

  execute(): void {
    this.previousIndex = this.taskList.getTaskIndex(this.id);
    this.removedTask = this.taskList.removeTask(this.id);
  }

  undo(): void {
    if (this.removedTask) {
      this.taskList.addTask(this.removedTask, this.previousIndex);
    }
  }
}
