let task = "";
let completedTaskCount = 0;

function showTask() {
    task === "" ? console.log("Задача отсутствует") : console.log(task);
}

function setTask(taskDescription) {
    if (task === "") {
        task = taskDescription;
    } else {
        console.log("Не могу добавить задачу, завершите или удалите предыдущую")
    }
}

function completeTask() {
    if (task === "") {
        console.log("Задача еще не была добавлена");
    } else {
        task = "";
        completedTaskCount++;
    }
}

function deleteTask() {
    if (task === "") {
        console.log("Задача еще не была добавлена");
    } else {
        task = "";
    }
}