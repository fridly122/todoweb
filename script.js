// API Base URL
const API_URL = 'http://localhost:3000/api/todos';

// Get DOM elements
const todoInput = document.getElementById('todo-input');
const descriptionInput = document.getElementById('description-input');
const prioritySelect = document.getElementById('priority-select');
const dueDateInput = document.getElementById('due-date-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');
const clearCompletedBtn = document.getElementById('clear-completed');

// Load todos from API
let todos = [];

// Fetch all todos from API
async function fetchTodos() {
    try {
        const response = await fetch(API_URL);
        todos = await response.json();
        renderTodos();
    } catch (err) {
        console.error('Error fetching todos:', err);
        showError('Failed to load todos. Make sure server is running!');
    }
}

// Show error message
function showError(message) {
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <span class="error-icon">⚠️</span>
        <span class="error-text">${message}</span>
    `;

    const optionsSection = document.querySelector('.options-section');
    optionsSection.parentNode.insertBefore(errorDiv, optionsSection.nextSibling);

    setTimeout(() => {
        errorDiv.classList.add('show');
    }, 10);

    setTimeout(() => {
        errorDiv.classList.remove('show');
        setTimeout(() => errorDiv.remove(), 300);
    }, 3000);
}

// Shake animation on element
function shakeElement(element) {
    element.classList.add('shake');
    element.style.borderColor = '#ff6b6b';
    setTimeout(() => {
        element.classList.remove('shake');
        element.style.borderColor = '';
    }, 500);
}

// Validate inputs
function validateInputs() {
    const text = todoInput.value.trim();
    const dueDate = dueDateInput.value;

    let isValid = true;
    let errorMessage = '';

    if (!text) {
        shakeElement(todoInput);
        todoInput.focus();
        isValid = false;
        errorMessage = 'Please enter a task name!';
    }

    if (!dueDate) {
        shakeElement(dueDateInput);
        if (isValid) {
            dueDateInput.focus();
        }
        isValid = false;
        if (!errorMessage) {
            errorMessage = 'Please select a due date!';
        } else {
            errorMessage += ' And due date!';
        }
    }

    if (!isValid) {
        showError(errorMessage);
    }

    return isValid;
}

// Format date for display
function formatDate(dateString) {
    if (!dateString) return null;

    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const taskDate = new Date(date);
    taskDate.setHours(0, 0, 0, 0);

    if (taskDate.getTime() === today.getTime()) {
        return { text: 'Today', class: 'today' };
    } else if (taskDate.getTime() === tomorrow.getTime()) {
        return { text: 'Tomorrow', class: '' };
    } else if (taskDate < today) {
        return { text: date.toLocaleDateString(), class: 'overdue' };
    } else {
        return { text: date.toLocaleDateString(), class: '' };
    }
}

// Render all todos
function renderTodos() {
    todoList.innerHTML = '';

    if (todos.length === 0) {
        todoList.innerHTML = '<li class="empty-state">No tasks yet. Add one above!</li>';
        taskCount.textContent = '0 tasks';
        return;
    }

    // Sort todos: high priority first, then by due date
    const sortedTodos = [...todos].sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
        if (priorityDiff !== 0) return priorityDiff;

        if (a.dueDate && b.dueDate) {
            return new Date(a.dueDate) - new Date(b.dueDate);
        }
        return a.dueDate ? -1 : 1;
    });

    sortedTodos.forEach((todo) => {
        const li = document.createElement('li');
        li.className = `todo-item priority-${todo.priority} ${todo.completed ? 'completed' : ''}`;

        const formattedDate = formatDate(todo.dueDate);

        const priorityLabels = {
            high: 'High',
            medium: 'Medium',
            low: 'Low'
        };

        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <div class="todo-content">
                <span class="todo-text">${escapeHtml(todo.text)}</span>
                ${todo.description ? `<span class="todo-description">${escapeHtml(todo.description)}</span>` : ''}
                <div class="todo-meta">
                    <span class="priority-badge ${todo.priority}">${priorityLabels[todo.priority]}</span>
                    ${formattedDate ? `<span class="due-date ${formattedDate.class}">📅 ${formattedDate.text}</span>` : ''}
                </div>
            </div>
            <button class="delete-btn">Delete</button>
        `;

        const checkbox = li.querySelector('.todo-checkbox');
        checkbox.addEventListener('change', () => toggleTodo(todo._id));

        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => deleteTodo(todo._id));

        todoList.appendChild(li);
    });

    updateTaskCount();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add a new todo
async function addTodo() {
    if (!validateInputs()) {
        return;
    }

    const text = todoInput.value.trim();
    const description = descriptionInput.value.trim();

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                text,
                description,
                priority: prioritySelect.value,
                dueDate: dueDateInput.value
            })
        });

        if (!response.ok) {
            throw new Error('Failed to add todo');
        }

        showSuccess('Task added successfully!');

        todoInput.value = '';
        descriptionInput.value = '';
        dueDateInput.value = '';
        prioritySelect.value = 'medium';

        await fetchTodos();
        todoInput.focus();
    } catch (err) {
        showError('Failed to add task. Please try again!');
    }
}

// Show success message
function showSuccess(message) {
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <span class="success-icon">✓</span>
        <span class="success-text">${message}</span>
    `;

    const optionsSection = document.querySelector('.options-section');
    optionsSection.parentNode.insertBefore(successDiv, optionsSection.nextSibling);

    setTimeout(() => {
        successDiv.classList.add('show');
    }, 10);

    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 300);
    }, 2000);
}

// Toggle todo completion
async function toggleTodo(id) {
    try {
        const todo = todos.find(t => t._id === id);
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: !todo.completed })
        });

        if (!response.ok) throw new Error('Failed to update todo');

        await fetchTodos();
    } catch (err) {
        showError('Failed to update task. Please try again!');
    }
}

// Delete a todo
async function deleteTodo(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to delete todo');

        await fetchTodos();
    } catch (err) {
        showError('Failed to delete task. Please try again!');
    }
}

// Update task count
function updateTaskCount() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const remaining = total - completed;

    if (total === 0) {
        taskCount.textContent = '0 tasks';
    } else if (remaining === 0) {
        taskCount.textContent = 'All tasks completed!';
    } else {
        taskCount.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
    }
}

// Clear completed todos
async function clearCompleted() {
    const completedCount = todos.filter(t => t.completed).length;
    if (completedCount === 0) {
        showError('No completed tasks to clear!');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/completed/clear`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to clear completed');

        showSuccess(`Cleared ${completedCount} completed task${completedCount !== 1 ? 's' : ''}!`);
        await fetchTodos();
    } catch (err) {
        showError('Failed to clear completed tasks. Please try again!');
    }
}

// Event listeners
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

clearCompletedBtn.addEventListener('click', clearCompleted);

// Remove error on input
todoInput.addEventListener('input', () => {
    todoInput.style.borderColor = '';
    const error = document.querySelector('.error-message');
    if (error && todoInput.value.trim()) {
        error.classList.remove('show');
        setTimeout(() => error.remove(), 300);
    }
});

dueDateInput.addEventListener('input', () => {
    dueDateInput.style.borderColor = '';
    const error = document.querySelector('.error-message');
    if (error && dueDateInput.value) {
        error.classList.remove('show');
        setTimeout(() => error.remove(), 300);
    }
});

// Initial load
fetchTodos();
