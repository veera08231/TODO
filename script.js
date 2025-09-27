document.addEventListener('DOMContentLoaded', () => {
    const taskNameInput = document.getElementById('taskName');
    const prioritySelect = document.getElementById('priority');
    const statusSelect = document.getElementById('status');
    const startDateInput = document.getElementById('startDate');
    const dueDateInput = document.getElementById('dueDate');
    const addBtn = document.getElementById('addBtn');
    const taskListBody = document.getElementById('taskList');

    let tasks = []; 
    let editingIndex = null;
    const renderTasks = () => {
        taskListBody.innerHTML = ''; 
        tasks.forEach((task, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${task.name}</td>
                <td>${task.startDate}</td>
                <td>${task.dueDate}</td>
                <td>${task.priority}</td>
                <td>${task.status}</td>
                <td class="actions">
                    <button class="edit-btn" data-index="${index}">Edit</button>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </td>
            `;
            taskListBody.appendChild(row);
        });
    };

    const clearForm = () => {
        taskNameInput.value = '';
        prioritySelect.value = 'medium';
        statusSelect.value = 'pending'; 
        startDateInput.value = '';
        dueDateInput.value = '';
        editingIndex = null; 
        addBtn.textContent = 'Add'; 
    };
    const saveTask = () => {
        const taskName = taskNameInput.value.trim();
        const priority = prioritySelect.value;
        const status = statusSelect.value;
        const startDate = startDateInput.value;
        const dueDate = dueDateInput.value;

        if (taskName === '') {
            alert('Task name cannot be empty!');
            return;
        }

        const taskData = {
            name: taskName,
            priority: priority,
            startDate: startDate,
            dueDate: dueDate,
            status: status
        };

        if (editingIndex !== null) {
            tasks[editingIndex] = taskData;
        } else {
            tasks.push(taskData);
        }

        renderTasks();
        clearForm(); 
    };
    const editTask = (index) => {
        const taskToEdit = tasks[index];
        taskNameInput.value = taskToEdit.name;
        prioritySelect.value = taskToEdit.priority;
        statusSelect.value = taskToEdit.status;
        startDateInput.value = taskToEdit.startDate;
        dueDateInput.value = taskToEdit.dueDate;

        editingIndex = index; 
        addBtn.textContent = 'Save Changes'; 
    };
    addBtn.addEventListener('click', saveTask);

    taskListBody.addEventListener('click', (event) => {
        const target = event.target;
        const index = parseInt(target.dataset.index, 10);

        if (target.classList.contains('delete-btn')) {
            tasks.splice(index, 1);
            renderTasks();
        } else if (target.classList.contains('edit-btn')) {

            editTask(index);
        }
    });

    renderTasks();
});
