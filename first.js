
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
    const fragment = document.querySelector('.popup-template').content.cloneNode(true);
    const dialog = fragment.querySelector('dialog');
    const closeBtn = dialog.querySelector('#closeBtn');
    closeBtn.addEventListener('click', () => {
        dialog.close();
        dialog.remove();
    })

    
    document.body.append(dialog);
    console.log(dialog);
    dialog.showModal();


}

