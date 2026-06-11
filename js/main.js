/**
 * Main Application Script
 * Demonstrates DOM Manipulation, Event Handling, and ES6 Modules
 */

import { Task, TaskManager } from './taskManager.js';
import { fetchWeather } from './weather.js';

// Instantiate the TaskManager
const taskManager = new TaskManager();

// --- DOM Elements ---
const form = document.getElementById('task-form');
const taskContainer = document.getElementById('task-container');
const totalTasksEl = document.getElementById('total-tasks');
const completedTasksEl = document.getElementById('completed-tasks');
const weatherContentEl = document.getElementById('weather-content');

// --- Initialization ---
const init = () => {
    renderTasks();
    loadWeather();
    bindEvents();
};

// --- Event Handlers ---
const bindEvents = () => {
    // Form Submit Event
    form.addEventListener('submit', handleAdd);

    // Event Delegation for Task Actions (Complete / Delete)
    taskContainer.addEventListener('click', handleTaskAction);
};

const handleAdd = (e) => {
    e.preventDefault(); // Prevent page reload

    // Get input values using DOM APIs
    const titleInput = document.getElementById('task-title');
    const priorityInput = document.getElementById('task-priority');
    const dueInput = document.getElementById('task-due');

    // Create a new task instance
    const newTask = new Task(titleInput.value, priorityInput.value, dueInput.value);
    
    taskManager.addTask(newTask);
    
    // Reset form
    form.reset();
    
    // Update UI
    renderTasks();
};

const handleTaskAction = (e) => {
    // Use closest to find the clicked button, dealing with icons inside buttons
    const target = e.target.closest('button');
    if (!target) return;

    // Retrieve data attribute (dataset)
    const taskId = target.dataset.id;
    const action = target.dataset.action;

    if (action === 'delete') {
        taskManager.deleteTask(taskId);
    } else if (action === 'toggle') {
        taskManager.toggleComplete(taskId);
    }

    // Update UI
    renderTasks();
};

// --- UI Rendering ---
const renderTasks = () => {
    const tasks = taskManager.getTasks();
    const stats = taskManager.getStats();

    // Update stats
    totalTasksEl.textContent = stats.total;
    completedTasksEl.textContent = stats.completed;

    // Clear current container
    taskContainer.innerHTML = '';

    if (tasks.length === 0) {
        taskContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">No tasks yet. Add one above!</p>';
        return;
    }

    // Render tasks using template literals mapping over array
    const tasksHtml = tasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <div class="task-content">
                <span class="task-title">${task.title}</span>
                <div class="task-meta">
                    <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                    <span>🗓️ ${task.dueDate || 'No date'}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="btn btn-success" data-id="${task.id}" data-action="toggle" title="${task.completed ? 'Undo' : 'Complete'}">
                    ${task.completed ? '↩️' : '✅'}
                </button>
                <button class="btn btn-danger" data-id="${task.id}" data-action="delete" title="Delete">
                    🗑️
                </button>
            </div>
        </div>
    `).join(''); // join into a single string

    // DOM Manipulation: Insert HTML
    taskContainer.innerHTML = tasksHtml;
};

// --- Weather Feature ---
const loadWeather = async () => {
    const data = await fetchWeather();

    if (data.error) {
        weatherContentEl.innerHTML = `
            <p class="weather-desc" style="color: var(--danger-color); font-size: 0.9rem;">
                ${data.error}
            </p>
        `;
        return;
    }

    // Render weather data using template literals
    weatherContentEl.innerHTML = `
        <div class="weather-temp">${data.temperature}°C</div>
        <div class="weather-desc">${data.description}</div>
        <div class="weather-meta">
            <span>💨 ${data.windspeed} km/h</span>
        </div>
    `;
};

// Start application
init();
