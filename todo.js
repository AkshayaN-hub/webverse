const taskInput = document.getElementById("taskInput");

const addTask = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addTask.addEventListener("click", () => {

const task = taskInput.value.trim();

if(task===""){

alert("Please enter a task");

return;

}

tasks.push({

text:task,

completed:false

});

saveTasks();

displayTasks();

taskInput.value="";

});

function displayTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

if(task.completed){

li.classList.add("completed");

}

li.innerHTML=`

<span>${task.text}</span>

<div>

<button class="complete">

✔

</button>

<button class="delete">

🗑

</button>

</div>

`;

li.querySelector(".complete").addEventListener("click",()=>{

tasks[index].completed=!tasks[index].completed;

saveTasks();

displayTasks();

});

li.querySelector(".delete").addEventListener("click",()=>{

tasks.splice(index,1);

saveTasks();

displayTasks();

});

taskList.appendChild(li);

});

}

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks));

}