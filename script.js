const inputBox = document.querySelector('.inputBox');
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addTaskButton');
const todoList = document.getElementById('todoList');
const inProgressList = document.getElementById('inProgressList');
const doneList = document.getElementById('doneList');

let draggedTask = null;

const saveToLocalStorage = () => {
    localStorage.setItem('todoList', todoList.innerHTML);
    localStorage.setItem('inProgressList', inProgressList.innerHTML);
    localStorage.setItem('doneList', doneList.innerHTML);
};

const deleteFromLocalStorage = (list) => {
    list.querySelectorAll('.task').forEach(task => {
        const deleteBtn = task.querySelector('.delete-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                task.remove();
                saveToLocalStorage();
            });
        }
    });
};

const enableDragAndDrop = () => {
    document.querySelectorAll('.task').forEach(task => {
        task.setAttribute('draggable', true);

        task.addEventListener('dragstart', () => {
            console.log('Drag started');
            draggedTask = task;
            task.classList.add('dragging');
        });

        task.addEventListener('dragend', () => {
            console.log('Drag ended');
            draggedTask = null;
            task.classList.remove('dragging');
        });
    });

    document.querySelectorAll('.column').forEach(column => {
        column.addEventListener('dragover', (e) => {
            console.log('Drag over');
            e.preventDefault();
        });

        column.addEventListener('drop', () => {
            console.log('Dropped');
            if (draggedTask) {
                const ul = column.querySelector('ul');
                if (ul) {
                    ul.appendChild(draggedTask);
                    saveToLocalStorage();
                    enableDragAndDrop(); 
                    deleteFromLocalStorage(ul);
                }
            }
        });
    });
};

const loadFromLocalStorage = () => {
    todoList.innerHTML = localStorage.getItem('todoList') || '';
    inProgressList.innerHTML = localStorage.getItem('inProgressList') || '';
    doneList.innerHTML = localStorage.getItem('doneList') || '';

    
    document.querySelectorAll('.task').forEach(task => {
        task.classList.remove('dragging');
    });

    [todoList, inProgressList, doneList].forEach(list => {
        deleteFromLocalStorage(list);
    });

    enableDragAndDrop();
};

window.onload = () => {
    loadFromLocalStorage();
};

const addTask = () => {
    const task = taskInput.value.trim().toLowerCase().replace(/\b\w/g, char => char.toUpperCase());


    if (task === '') {
        alert('Please enter a task.');
        return;
    }

    const li = document.createElement('li');
    li.className = 'task';
    li.textContent = task;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');

    deleteBtn.addEventListener('click', () => {
        li.remove();
        saveToLocalStorage();
    });

    li.appendChild(deleteBtn);
    todoList.appendChild(li);
    taskInput.value = '';

    deleteFromLocalStorage(todoList);
    enableDragAndDrop();
    saveToLocalStorage();
};

addButton.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
