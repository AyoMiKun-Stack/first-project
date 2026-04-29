document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');
    const emptyState = document.getElementById('empty-state');

    // State
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Checkmark SVG
    const checkmarkSvg = `
        <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    `;

    // Trash SVG
    const trashSvg = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
    `;

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        updateEmptyState();
    }

    function updateEmptyState() {
        if (tasks.length === 0) {
            emptyState.style.display = 'block';
            taskList.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            taskList.style.display = 'flex';
        }
    }

    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach(task => {
            const li = createTaskElement(task);
            taskList.appendChild(li);
        });
        updateEmptyState();
    }

    function createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        const checkbox = document.createElement('div');
        checkbox.className = 'checkbox-custom';
        checkbox.innerHTML = checkmarkSvg;
        checkbox.addEventListener('click', () => toggleTask(task.id, li));

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = trashSvg;
        deleteBtn.setAttribute('aria-label', 'Delete task');
        deleteBtn.addEventListener('click', () => deleteTask(task.id, li));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        return li;
    }

    function addTask(text) {
        const trimmedText = text.trim();
        if (!trimmedText) return;

        const newTask = {
            id: Date.now().toString(),
            text: trimmedText,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();

        const li = createTaskElement(newTask);
        taskList.appendChild(li);
        updateEmptyState();
        
        taskInput.value = '';
        taskInput.focus();
    }

    function toggleTask(id, element) {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            
            if (task.completed) {
                element.classList.add('completed');
            } else {
                element.classList.remove('completed');
            }
        }
    }

    function deleteTask(id, element) {
        element.classList.add('removing');
        
        // Wait for animation to finish before removing from DOM
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            element.remove();
        }, 300);
    }

    // Event Listeners
    addBtn.addEventListener('click', () => addTask(taskInput.value));
    
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask(taskInput.value);
        }
    });

    // Initial render
    renderTasks();
});
