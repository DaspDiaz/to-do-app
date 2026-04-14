// script.js
document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const prioritySelect = document.getElementById('priority-select');
    const taskList = document.getElementById('task-list');

    // Carrega tarefas do localStorage (persiste mesmo após fechar o navegador)
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    /**
     * Salva as tarefas no localStorage
     */
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    /**
     * Renderiza a lista de tarefas dinamicamente
     */
    function renderTasks() {
        taskList.innerHTML = '';

        if (tasks.length === 0) {
            const emptyMsg = document.createElement('li');
            emptyMsg.style.textAlign = 'center';
            emptyMsg.style.padding = '30px 20px';
            emptyMsg.style.color = '#888';
            emptyMsg.style.fontStyle = 'italic';
            emptyMsg.innerHTML = 'Nenhuma tarefa ainda.<br>Adicione uma acima!';
            taskList.appendChild(emptyMsg);
            return;
        }

        tasks.forEach((task, index) => {
            // Normaliza nome da prioridade para classes CSS (remove acento)
            let prioClass = task.priority.toLowerCase();
            if (prioClass === 'média') prioClass = 'media';

            const li = document.createElement('li');
            li.className = `task-item ${prioClass}`;

            li.innerHTML = `
                <input 
                    type="checkbox" 
                    ${task.completed ? 'checked' : ''} 
                    data-index="${index}">
                
                <span class="task-text ${task.completed ? 'completed' : ''}">
                    ${task.description}
                </span>
                
                <span class="priority-badge ${prioClass}">
                    ${task.priority}
                </span>
                
                <button 
                    class="delete-btn" 
                    data-index="${index}" 
                    title="Excluir tarefa">
                    ✕
                </button>
            `;

            taskList.appendChild(li);
        });
    }

    // Delegação de eventos para a lista (melhor performance e simplicidade)
    taskList.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
            const index = parseInt(e.target.dataset.index);
            tasks[index].completed = e.target.checked;
            saveTasks();
            renderTasks();
        }
    });

    taskList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const index = parseInt(e.target.dataset.index);
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        }
    });

    // Adiciona nova tarefa
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const description = taskInput.value.trim();
        if (description === '') return;

        const priority = prioritySelect.value;

        // Adiciona no topo (mais recente primeiro)
        tasks.unshift({
            id: Date.now(),
            description: description,
            priority: priority,
            completed: false
        });

        saveTasks();
        renderTasks();

        // Limpa o formulário
        taskInput.value = '';
        taskInput.focus();
    });

    // Render inicial
    renderTasks();
});