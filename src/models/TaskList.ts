import type { Task } from './Task';

export class TaskList {
  private tasks = new Map<string, Task>();

  addTask(task: Task, index = this.tasks.size): void {
    const storedTask = structuredClone(task);
    if (index === this.tasks.size || this.tasks.has(task.id)) {
      this.tasks.set(task.id, storedTask);
      return;
    }

    const entries = Array.from(this.tasks.entries());
    entries.splice(index, 0, [task.id, storedTask]);
    this.tasks = new Map(entries);
  }

  removeTask(id: string): Task | undefined {
    const task = this.getTask(id);
    this.tasks.delete(id);
    return task;
  }

  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) {
      return undefined;
    }

    const updated: Task = {
      ...task,
      ...updates,
      id,
      title: updates.title ?? task.title,
      completed: updates.completed ?? task.completed,
      createdAt: updates.createdAt ?? task.createdAt,
      priority: updates.priority ?? task.priority,
    };
    this.addTask(updated);
    return this.getTask(id);
  }

  completeTask(id: string, completed = true): Task | undefined {
    return this.updateTask(id, { completed });
  }

  hasTask(id: string): boolean {
    return this.tasks.has(id);
  }

  getTask(id: string): Task | undefined {
    const task = this.tasks.get(id);
    return task && structuredClone(task);
  }

  getTaskIndex(id: string): number {
    return Array.from(this.tasks.keys()).indexOf(id);
  }

  getAllTasks(): Task[] {
    return Array.from(this.tasks.values(), task => structuredClone(task));
  }
}
