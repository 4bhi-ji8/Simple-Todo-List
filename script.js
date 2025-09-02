document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // add task
    addTaskBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // create li element
        const li = document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center my-3 fw-bold bg-light text-dark";

        // create span for task text
        const span = document.createElement('span');
        span.textContent = taskText;

        // toggle strike through on click
        span.addEventListener('click', () => {
            span.classList.toggle("completed");
        });

        // create a delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = "btn btn-danger";
        deleteBtn.textContent = "Delete";

        // make delete button functional
        deleteBtn.addEventListener('click', () => {
            li.remove();
        });

        // append span and delete button to li
        li.appendChild(span);
        li.appendChild(deleteBtn);

        // append li to task list
        taskList.appendChild(li);

        // clear input field
        taskInput.value = "";

    });

});
