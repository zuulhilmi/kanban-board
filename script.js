const taskForm = document.querySelector("#task-form");
const taskTitleInput = document.querySelector("#task-title");
const taskDescriptionInput = document.querySelector("#task-description");
const todoColumn = document.querySelector("#todo-column");
const boardColumns = document.querySelectorAll(".board-column");
const taskDialog = document.querySelector("#add-task-dialog");
const addTaskButton = document.querySelector(".add-task-btn");
const closeTaskDialogButton = document.querySelector("#close-task-dialog");
const cancelTaskButton = document.querySelector("#cancel-task");
let draggedTask = null;

function updateEmptyState(column) {
    const emptyState = column.querySelector("[data-empty-state]");
    const hasTasks = column.querySelector(".task-card") !== null;

    if (hasTasks && emptyState) {
        emptyState.remove();
    } else if (!hasTasks && !emptyState) {
        const placeholder = document.createElement("p");
        placeholder.className = "card-body task-list empty-state text-body-secondary mb-0";
        placeholder.dataset.emptyState = "";
        placeholder.textContent = "No tasks yet.";
        column.append(placeholder);
    }
}

addTaskButton.addEventListener("click", () => {
    taskDialog.showModal();
    taskTitleInput.focus();
});

closeTaskDialogButton.addEventListener("click", () => taskDialog.close());
cancelTaskButton.addEventListener("click", () => taskDialog.close());

taskDialog.addEventListener("click", (event) => {
    if (event.target === taskDialog) {
        taskDialog.close();
    }
});

boardColumns.forEach((column) => {
    column.addEventListener("dragstart", (event) => {
        const task = event.target.closest(".task-card");
        if (!task) {
            return;
        }

        draggedTask = task;
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", "kanban-task");
        task.classList.add("is-dragging");
    });

    column.addEventListener("dragover", (event) => {
        if (!draggedTask) {
            return;
        }

        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        column.classList.add("is-drop-target");
    });

    column.addEventListener("dragleave", (event) => {
        if (!event.relatedTarget || !column.contains(event.relatedTarget)) {
            column.classList.remove("is-drop-target");
        }
    });

    column.addEventListener("drop", (event) => {
        if (!draggedTask) {
            return;
        }

        event.preventDefault();
        column.classList.remove("is-drop-target");

        const sourceColumn = draggedTask.closest(".board-column");
        if (!sourceColumn || sourceColumn === column) {
            return;
        }

        column.append(draggedTask);
        updateEmptyState(sourceColumn);
        updateEmptyState(column);
    });

    column.addEventListener("dragend", () => {
        if (draggedTask) {
            draggedTask.classList.remove("is-dragging");
        }

        draggedTask = null;
        boardColumns.forEach((boardColumn) => {
            boardColumn.classList.remove("is-drop-target");
        });
    });
});

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();

    if (!title) {
        taskTitleInput.setCustomValidity("Please enter a task title.");
        taskTitleInput.reportValidity();
        taskTitleInput.setCustomValidity("");
        taskTitleInput.focus();
        return;
    }

    const task = document.createElement("article");
    task.className = "card-body task-card";
    task.setAttribute("draggable", "true");

    const taskHeading = document.createElement("h3");
    taskHeading.className = "h6 card-title";
    taskHeading.textContent = title;
    task.append(taskHeading);

    if (description) {
        const taskDescription = document.createElement("p");
        taskDescription.className = "card-text text-body-secondary mb-0";
        taskDescription.textContent = description;
        task.append(taskDescription);
    }

    todoColumn.append(task);
    updateEmptyState(todoColumn);

    taskForm.reset();
    taskDialog.close();
});

