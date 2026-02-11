const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const filters = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";


// SAVE TO LOCALSTORAGE
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ADD TASK
function addTask() {
    const text = input.value.trim();
    if (!text) return alert("Enter task");

    tasks.push({ text, completed:false });
    input.value = "";
    saveTasks();
    render();
}


// RENDER TASKS
function render() {
    list.innerHTML = "";

    let filtered = tasks.filter(task => {
        if(currentFilter==="pending") return !task.completed;
        if(currentFilter==="completed") return task.completed;
        return true;
    });

    filtered.forEach((task, index) => {

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        if(task.completed) span.classList.add("completed");

        span.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            render();
        };

        const actions = document.createElement("div");
        actions.className = "actions";

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete";
        del.onclick = () => {
            tasks.splice(index,1);
            saveTasks();
            render();
        };

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "edit";
        edit.onclick = () => {
            const newText = prompt("Edit task", task.text);
            if(newText){
                task.text = newText;
                saveTasks();
                render();
            }
        };

        actions.append(edit, del);
        li.append(span, actions);
        list.append(li);
    });
}


// FILTER BUTTONS
filters.forEach(btn => {
    btn.onclick = () => {
        filters.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        render();
    };
});


// ENTER KEY
input.addEventListener("keypress", e=>{
    if(e.key==="Enter") addTask();
});

addBtn.onclick = addTask;

// INITIAL RENDER
render();
