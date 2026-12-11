import { randomUUID } from 'node:crypto';
import { AddTaskCommand } from '../commands/AddTaskCommand';
import { CommandHistory } from '../commands/CommandHistory';
import { CompleteTaskCommand } from '../commands/CompleteTaskCommand';
import { RemoveTaskCommand } from '../commands/RemoveTaskCommand';
import { UpdateTaskCommand } from '../commands/UpdateTaskCommand';
import type { Task } from '../models/Task';
import { TaskList } from '../models/TaskList';

export class TaskManager {
  private readonly taskList = new TaskList();
  private readonly history = new CommandHistory();

  addTask(task: Omit<Task, 'id' | 'createdAt' | 'completed'>): string {
    const newTask: Task = {
      ...task,
      id: randomUUID(),
      createdAt: new Date(),
      completed: false,
    };
    this.history.executeCommand(new AddTaskCommand(this.taskList, newTask));
    return newTask.id;
  }

  removeTask(id: string): void {
    if (this.taskList.hasTask(id)) {
      this.history.executeCommand(new RemoveTaskCommand(this.taskList, id));
    }
  }

  updateTask(id: string, updates: Partial<Task>): void {
    if (this.taskList.hasTask(id)) {
      this.history.executeCommand(new UpdateTaskCommand(this.taskList, id, updates));
    }
  }

  completeTask(id: string, completed = true): void {
    if (this.taskList.hasTask(id)) {
      this.history.executeCommand(new CompleteTaskCommand(this.taskList, id, completed));
    }
  }

  undo(): void {
    this.history.undo();
  }

  redo(): void {
    this.history.redo();
  }

  getTasks(): Task[] {
    return this.taskList.getAllTasks();
  }
}
