// addTask event listener
const textField = document.querySelector('#addTask');
textField.addEventListener("keydown", (event) => {
    if (event.key == "Enter") {
        addTask(textField.value);
        textField.value = "";
    }
});

const addBtn = document.querySelector('#addBtn');
addBtn.addEventListener("click", () => {
    addTask(textField.value);
});

const trash = document.querySelector('#trash');
trash.addEventListener("click", () => {
    const checked = document.querySelectorAll('.checked');
    for (let i = 0; i < checked.length; i++) {
        checked[i].remove();
    }
});

// add task function
function addTask(text) {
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
            addTask(text);
        });
        checkedList.append(checked);

        task.remove();
    });

    taskText.textContent = text;
    taskList.append(task);

    console.log(document.body);
}

