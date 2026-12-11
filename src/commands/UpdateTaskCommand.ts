import type { Task } from '../models/Task';
import type { TaskList } from '../models/TaskList';
import { AbstractCommand } from './AbstractCommand';

export class UpdateTaskCommand extends AbstractCommand {
  private readonly updates: Partial<Task>;
  private previousTask?: Task;

  constructor(
    private readonly taskList: TaskList,
    private readonly id: string,
    updates: Partial<Task>,
  ) {
    super();
    this.updates = structuredClone(updates);
  }

  execute(): void {
    this.previousTask = this.taskList.getTask(this.id);
    this.taskList.updateTask(this.id, this.updates);
  }

  undo(): void {
    if (this.previousTask) {
      this.taskList.addTask(this.previousTask);
    }
  }
}
