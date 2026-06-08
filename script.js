const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <h3 class="${task.completed ? "completed" : ""}">
                    ${task.name}
                </h3>
                <small>${task.date || "No Date"}</small>
            </div>

            <div class="actions">
                <button onclick="toggleTask(${index})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button onclick="editTask(${index})">
                    Edit
                </button>

                <button onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    saveTasks();
}

function addTask(){

    const name = taskInput.value.trim();

    if(name === ""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        name:name,
        date:taskDate.value,
        completed:false
    });

    taskInput.value="";
    taskDate.value="";

    renderTasks();
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    renderTasks();
}

function editTask(index){

    const updatedTask =
    prompt("Edit Task", tasks[index].name);

    if(updatedTask){

        tasks[index].name = updatedTask;

        renderTasks();
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    renderTasks();
}

renderTasks();