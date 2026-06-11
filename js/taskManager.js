/**
 * Task Class (ES6 Classes, Objects)
 */
export class Task {
    constructor(title, priority, dueDate) {
        this.id = Date.now().toString(); // Simple unique ID
        this.title = title;
        this.priority = priority;
        this.dueDate = dueDate;
        this.completed = false;
        this.createdAt = new Date().toISOString();
    }
}

/**
 * TaskManager Class
 * Handles Arrays, Objects, and Local Storage
 */
export class TaskManager {
    constructor() {
        this.tasks = [];
        this.loadFromStorage();
    }

    // Methods using Array operations and Local Storage
    addTask(task) {
        this.tasks.push(task);
        this.saveToStorage();
    }

    deleteTask(id) {
        // ES6 Array filter function
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveToStorage();
    }

    toggleComplete(id) {
        // ES6 Array map function
        this.tasks = this.tasks.map(task => {
            if (task.id === id) {
                // Object spread syntax to create a new object with updated property
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        this.saveToStorage();
    }

    getTasks() {
        return this.tasks;
    }

    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        return { total, completed }; // ES6 Property shorthand
    }

    saveToStorage() {
        // Browser API: Local Storage + JSON stringify
        localStorage.setItem('dashboard_tasks', JSON.stringify(this.tasks));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('dashboard_tasks');
        if (stored) {
            this.tasks = JSON.parse(stored);
        }
    }
}
