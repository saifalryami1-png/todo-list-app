let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

window.addEventListener('load', () => {
    renderTasks();
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
});

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;
    
    const task = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    tasks.unshift(task);
    saveTasks();
    input.value = '';
    input.focus();
    renderTasks();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(id) {
    if (confirm('هل تريد حذف هذه المهمة؟')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    }
}

function clearCompleted() {
    if (tasks.filter(t => t.completed).length === 0) {
        alert('لا توجد مهام مكتملة');
        return;
    }
    if (confirm('هل تريد حذف جميع المهام المكتملة؟')) {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks();
    }
}

function clearAll() {
    if (tasks.length === 0) {
        alert('لا توجد مهام');
        return;
    }
    if (confirm('هل تريد حذف جميع المهام؟')) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    
    if (tasks.length === 0) {
        tasksList.innerHTML = '<div class="empty-state">📭 لا توجد مهام</div>';
        return;
    }
    
    tasksList.innerHTML = tasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
            <div class="task-text">${escapeHtml(task.text)}</div>
            <button class="task-btn" onclick="deleteTask(${task.id})">حذف</button>
        </div>
    `).join('');
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function escapeHtml(text) {
    const map = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'};
    return text.replace(/[&<>"']/g, m => map[m]);
}