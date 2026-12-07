class TaskManager {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  addTask(title) {
    if (!title || typeof title !== 'string' || title.trim() === '') {
      throw new Error('Task title must be a non-empty string');
    }
    const task = { id: this.nextId++, title: title.trim(), completed: false };
    this.tasks.push(task);

    console.log(`[TaskManager] Task added: "${task.title}" (id: ${task.id})`);

    return task;
  }

  getTasks() {

    console.log(`[TaskManager] Retrieved all tasks (${this.tasks.length} tasks)`);

    return [...this.tasks];
  }

  completeTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) throw new Error(`Task with id ${id} not found`);
    task.completed = true;
    console.log(`[TaskManager] Task completed: "${task.title}" (id: ${task.id})`);

    return task;
  }

  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) throw new Error(`Task with id ${id} not found`);
    const [removed] = this.tasks.splice(index, 1);

    console.log(`[TaskManager] Task deleted: "${removed.title}" (id: ${removed.id})`);

    return removed;
  }

  getPendingTasks() {
    const pending = this.tasks.filter(t => !t.completed);
    console.log(`[TaskManager] Retrieved pending tasks (${pending.length} tasks)`);
    
    return pending;
  }

  getCompletedTasks() {
    const completed = this.tasks.filter(t => t.completed);
    console.log(`[TaskManager] Retrieved completed tasks (${completed.length} tasks)`);

    return completed;
  }
}

module.exports = TaskManager;
