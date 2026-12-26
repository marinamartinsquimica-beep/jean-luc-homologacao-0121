// Funções auxiliares
function generateId() {
    // Identificador único baseado em timestamp e número aleatório
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const data = localStorage.getItem('tasks');
    return data ? JSON.parse(data) : [];
}

function renderTasks() {
    const tasks = loadTasks();
    const listEl = document.getElementById('taskList');
    listEl.innerHTML = '';
    let pending = 0, completed = 0;
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item' + (task.completed ? ' completed' : '');
        li.dataset.id = task.id;

        const span = document.createElement('span');
        span.className = 'task-text';
        // Tratar como texto puro
        span.textContent = task.text;

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const completeBtn = document.createElement('button');
        completeBtn.className = 'complete-btn';
        completeBtn.textContent = task.completed ? 'Desfazer' : 'Concluir';
        completeBtn.addEventListener('click', () => toggleComplete(task.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Excluir';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);
        listEl.appendChild(li);

        if (task.completed) completed++; else pending++;
    });
    document.getElementById('pendingCount').textContent = `Pendentes: ${pending}`;
    document.getElementById('completedCount').textContent = `Concluídas: ${completed}`;
}

function addTask(text) {
    if (!text.trim()) return;
    const tasks = loadTasks();
    tasks.push({ id: generateId(), text: text.trim(), completed: false });
    saveTasks(tasks);
    renderTasks();
}

function toggleComplete(id) {
    const tasks = loadTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks(tasks);
        renderTasks();
    }
}

function deleteTask(id) {
    let tasks = loadTasks();
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(tasks);
    renderTasks();
}

// Eventos de UI
document.getElementById('addBtn').addEventListener('click', () => {
    const input = document.getElementById('newTask');
    addTask(input.value);
    input.value = '';
    input.focus();
});

document.getElementById('newTask').addEventListener('keypress', e => {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('addBtn').click();
    }
});

// Inicialização
renderTasks();