$(document).ready(function () {
    showTasks();
});

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
    let tasks = getTasks();
    $("#taskList").empty();

    for (let i = 0; i < tasks.length; i++) {
        let style = tasks[i].done ? "text-decoration-line-through text-success" : "";

        $("#taskList").append(
            `<li class="list-group-item d-flex justify-content-between align-items-center">
                <span class="${style}">${tasks[i].name}</span>
                <div>
                    <button class="btn btn-success btn-sm" onclick="markDone(${i})">✔</button>
                    <button class="btn btn-warning btn-sm" onclick="editTask(${i})">✏</button>
                    <button class="btn btn-danger btn-sm" onclick="removeTask(${i})">✖</button>
                </div>
            </li>`
        );
    }
}

$("#addTask").click(function () {
    let text = $("#taskInput").val().trim();

    if (text === "") {
        $("#errorMsg").text("Please enter a task");
        return;
    }

    $("#errorMsg").text("");

    let tasks = getTasks();
    tasks.push({ name: text, done: false });
    saveTasks(tasks);

    $("#taskInput").val("");
    showTasks();
});

function removeTask(index) {
    let tasks = getTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    showTasks();
}

function markDone(index) {
    let tasks = getTasks();
    tasks[index].done = !tasks[index].done;
    saveTasks(tasks);
    showTasks();
}

function editTask(index) {
    let tasks = getTasks();
    let updated = prompt("Edit task", tasks[index].name);

    if (updated !== null && updated.trim() !== "") {
        tasks[index].name = updated;
        saveTasks(tasks);
        showTasks();
    }
}

$("#clearAll").click(function () {
    if (confirm("Delete all tasks?")) {
        localStorage.removeItem("tasks");
        showTasks();
    }
});
