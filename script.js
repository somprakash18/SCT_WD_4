const taskInput=document.getElementById("taskInput");

const taskList=document.getElementById("taskList");

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks));

}

function addTask(){

let text=taskInput.value.trim();

if(text===""){

alert("Enter Task");

return;

}

tasks.push({

text:text,

completed:false

});

taskInput.value="";

saveTasks();

displayTasks();

}

function displayTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

let span=document.createElement("span");

span.innerText=task.text;

if(task.completed){

span.classList.add("completed");

}

li.appendChild(span);

let icons=document.createElement("div");

icons.className="icons";

icons.innerHTML=`

<i class="fa-solid fa-check"></i>

<i class="fa-solid fa-pen"></i>

<i class="fa-solid fa-trash"></i>

`;

icons.children[0].onclick=()=>{

tasks[index].completed=!tasks[index].completed;

saveTasks();

displayTasks();

}

icons.children[1].onclick=()=>{

let newTask=prompt("Edit Task",task.text);

if(newTask){

tasks[index].text=newTask;

saveTasks();

displayTasks();

}

}

icons.children[2].onclick=()=>{

tasks.splice(index,1);

saveTasks();

displayTasks();

}

li.appendChild(icons);

taskList.appendChild(li);

});

}