const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskText = taskInput.value;

    if(taskText === ""){
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    const btnContainer = document.createElement("div");
    btnContainer.classList.add("task-buttons");

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.classList.add("edit-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.classList.add("delete-btn");

    editBtn.addEventListener("click", function(){

        const updatedTask = prompt(
            "Edit your task:",
            span.textContent
        );

        if(updatedTask !== null && updatedTask !== ""){
            span.textContent = updatedTask;
        }

    });

    deleteBtn.addEventListener("click", function(){

        li.remove();

    });

    
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    
    li.appendChild(span);
    li.appendChild(btnContainer);

    
    taskList.appendChild(li);


    taskInput.value = "";

});