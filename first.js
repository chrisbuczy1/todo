
// // getElementById();
// const addBtn = document.getElementById('addBtn');

// console.log(addBtn);

// // getElementByClassName();

// // returns a list of all tasks
// const task = document.getElementsByClassName('task');
// for (let i = 0; i < task.length; i++) {
//     console.log(task[i]);
// }

// // getElementByTagName();

// const divs = document.getElementsByTagName('li')
// console.log(divs);

// // querySelector()
// const list = document.querySelector('ul');
// console.log(list);

// // querySelectorAll()
// const listItems = document.querySelectorAll('li');
// console.log(listItems);

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") createTaskMenu();   
})

function addTask() {

}

function removeTask() {

}

function createTaskMenu() {
    const menu = document.querySelector('.popup-template').content.cloneNode(true);
    const task = document.querySelector('.task-template').content.cloneNode(true);
    const taskList = document.querySelector('.task-list');

    taskList.append(task);

    console.log(menu);
    document.body.append(menu);
    

}

