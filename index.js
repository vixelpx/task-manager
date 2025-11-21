const tasks = [];

let completedTaskCount = 0;

const taskPrototype = {
    init(title, description = "Нет описания") {
        this.title = title;
        this.description = description;
        this.isCompleted = false;
        this.createdDate = new Date();
        this.completedDate = null;
        return this;
    }
};

function showTasks() {
    if (tasks.length === 0) {
        console.log("Задачи отсутствуют");
        return;
    }

    console.log("------ СПИСОК ЗАДАЧ ------")

    tasks.forEach((task, index) => {
        console.log(`--- Задача #${index + 1} ---`);
        console.log(`Название: ${task.title}`);
        console.log(`Описание: ${task.description}`);
        console.log(`Выполнена: ${task.isCompleted}`);
        console.log(`Создана: ${task.createdDate}`);
        console.log(`Завершена: ${task.completedDate}`);
        console.log("");
    });
}

function setTask(title, description) {
    if (!title || title.trim() === "") {
        console.log("Ошибка: заголовок задачи не может быть пустым.");
        return null;
    }

    const task = Object.create(taskPrototype).init(title, description);
    tasks.push(task);
    console.log(`Задача "${title}" была успешно  добавлена!`);
    return task;
}

function completeTask(taskNumber) {
    const index = taskNumber - 1;
    const task = tasks[index];

    if (task === undefined) {
        console.log('Задача с таким номером отсутствует. Проверьте ваш список задач');
    } else {
        task.isCompleted = true;
        task.completedDate = new Date();
        console.log(`Задача №${taskNumber} успешно выполнена! Дата выполнения: ${task.completedDate}`)
        completedTaskCount++;
    }
}

function deleteTask(taskNumber) {
    const index = taskNumber - 1;
    const task = tasks[index];

    if (!task) {
        console.log('Задача с таким номером отсутствует. Проверьте ваш список задач');
        return;
    }

    if (!task.isCompleted) {
        const confirmed = confirm(
            `Задача "${task.title}" еще не выполнена. Вы уверены, что хотите удалить её?`
        );

        if (!confirmed) {
            console.log("Удаление отменено.");
            return;
        }
    }

    tasks.splice(index, 1);

    console.log(`Задача "${task.title}" была успешно удалена.`);
}

function clearTasks() {
    if (tasks.length === 0) {
        console.log("Задачи отсутствуют");
        return
    }

    tasks.length = 0;
    completedTaskCount = 0;

    console.log("Список задач успешно очищен");
}

setTask("Купить продукты", "Хлеб, молоко, яйца");
setTask("Учить JS", "Разобраться в прототипах");
showTasks();
completeTask(1);
showTasks();
deleteTask(2);
showTasks();
clearTasks();
showTasks();