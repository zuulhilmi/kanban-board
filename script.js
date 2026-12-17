const taskForm = document.querySelector("#task-form");
const taskTitleInput = document.querySelector("#task-title");
const taskDescriptionInput = document.querySelector("#task-description");
const todoTasks = document.querySelector("#todo-tasks");
const todoCount = document.querySelector("#todo-count");

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();

    if (!title) {
        taskTitleInput.focus();
        return;
    }

    const emptyState = todoTasks.querySelector("[data-empty-state]");
    if (emptyState) {
        emptyState.remove();
    }

    const task = document.createElement("article");
    task.className = "card task-card mb-3";

    const taskBody = document.createElement("div");
    taskBody.className = "card-body";

    const taskHeading = document.createElement("h3");
    taskHeading.className = "h6 card-title";
    taskHeading.textContent = title;
    taskBody.append(taskHeading);

    if (description) {
        const taskDescription = document.createElement("p");
        taskDescription.className = "card-text text-body-secondary mb-0";
        taskDescription.textContent = description;
        taskBody.append(taskDescription);
    }

    task.append(taskBody);
    todoTasks.append(task);

    const taskCount = todoTasks.querySelectorAll(".task-card").length;
    todoCount.textContent = taskCount;
    todoCount.setAttribute("aria-label", `${taskCount} ${taskCount === 1 ? "task" : "tasks"}`);

    taskForm.reset();
    taskTitleInput.focus();
});