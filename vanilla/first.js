// renderTask event listener
let tasks = [];
let id = 0;

const textField = document.querySelector('#addTask');
textField.addEventListener("keydown", (event) => {
    if (event.key == "Enter") {
        renderTask(textField.value);
        addTask(textField.value);
        textField.value = "";
    }
});

const addBtn = document.querySelector('#addBtn');
addBtn.addEventListener("click", () => {
    renderTask(textField.value);
    addTask(textField.value);
    textField.value = "";
});

const trash = document.querySelector('#trash');
trash.addEventListener("click", () => {
    console.log(tasks);

    const checked = document.querySelectorAll('.checked');
    let p = null;
    for (let i = 0; i < checked.length; i++) {
        checked[i].remove();
        p = checked[i].querySelector('p');
        tasks = tasks.filter((task) => {
            console.log(`"${p.textContent}"` + " " + `"${task.text}"`);
            console.log(tasks);
            return task.text != p.textContent;
            
        });
    }
    
    saveTasks();
});

// add task function
function renderTask(text) {
    const frag = document.querySelector('.task-template').content.cloneNode(true);
    const task = frag.querySelector('.task');
    const taskList = document.querySelector('.task-list');
    const taskText = task.querySelector('p');
    const rmvBtn = task.querySelector('#rmvBtn');

    const checkFrag = document.querySelector('.checked-template').content.cloneNode(true);
    const checked = checkFrag.querySelector('.checked');
    const checkedList = document.querySelector('.checked-list');
    const checkedText = checked.querySelector('p');
    const checkedBtn = checked.querySelector('#checkedBtn');

    rmvBtn.addEventListener("click", () => {
        checkedText.textContent = text;
        checkedBtn.addEventListener("click", () => {
            checked.remove()
            renderTask(text);
        });
        checkedList.append(checked);

        task.remove();
    });

    taskText.textContent = text;
    taskList.append(task);
    
}

function addTask(text) {
    tasks.push({text: text, completed: false, id: id});
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].completed === false) {
                renderTask(tasks[i].text);
            } else {

            }
        }
    }

    console.log(savedTasks);
}

function removeTasks() {
    localStorage.removeItem(tasks);
}

loadTasks();