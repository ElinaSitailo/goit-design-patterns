import { TaskManager } from './services/TaskManager';

const manager = new TaskManager();

function showTasks(label: string): void {
  console.log(`--- ${label} ---`);
  console.log(manager.getTasks());
}

const taskId = manager.addTask({
  title: 'Завершити домашнє завдання',
  priority: 'high',
});
showTasks('Після додавання задачі');

manager.updateTask(taskId, {
  title: 'Завершити складне домашнє завдання',
  priority: 'medium',
});
showTasks('Після оновлення задачі');

manager.completeTask(taskId, true);
showTasks('Після позначення задачі як виконаної');

manager.removeTask(taskId);
showTasks('Після видалення задачі');

manager.undo();
showTasks('Після undo видалення');

manager.undo();
showTasks('Після undo позначення задачі як виконаної');

manager.undo();
showTasks('Після undo оновлення задачі');

manager.undo();
showTasks('Після undo додавання задачі');

manager.redo();
showTasks('Після redo додавання задачі');

manager.redo();
showTasks('Після redo оновлення задачі');

manager.redo();
showTasks('Після redo позначення задачі як виконаної');

manager.redo();
showTasks('Після redo видалення задачі');
