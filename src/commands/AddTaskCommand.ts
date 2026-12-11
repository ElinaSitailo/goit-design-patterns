import type { Task } from '../models/Task';
import type { TaskList } from '../models/TaskList';
import { AbstractCommand } from './AbstractCommand';

export class AddTaskCommand extends AbstractCommand {
  private readonly task: Task;

  constructor(private readonly taskList: TaskList, task: Task) {
    super();
    this.task = structuredClone(task);
  }

  execute(): void {
    this.taskList.addTask(this.task);
  }

  undo(): void {
    this.taskList.removeTask(this.task.id);
  }
}
