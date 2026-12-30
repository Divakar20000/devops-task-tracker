
const taskInput = document.getElementById("taskInput");
const taskStatus = document.getElementById("taskStatus");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");

addTaskBtn.addEventListener("click", function () {

    const taskName = taskInput.value.trim();
    const status = taskStatus.value;
    const priority = taskPriority.value;

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = taskName;

    const statusText = document.createElement("span");
    statusText.textContent = status;
    statusText.className = "status";

    const priorityText = document.createElement("span");
    priorityText.textContent = priority;
    priorityText.className = "priority";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.append(taskText, statusText, priorityText, deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
});
