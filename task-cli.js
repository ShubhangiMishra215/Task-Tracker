const fs = require('fs')

const args = process.argv.slice(2)
const command = args[0]
const commandArgs= args.slice(1)

function loadTasks(){
    if(!fs.existsSync('tasks.json')){
        return[]
    }
    const readArgs = fs.readFileSync('tasks.json','utf8')
    const tasks = JSON.parse(readArgs)    
    return tasks
}

function saveTasks(tasks){
    const json = JSON.stringify(tasks, null, 2);
    fs.writeFileSync('tasks.json',json)
}

function getNextId(tasks){
    if(tasks.length === 0) return 1;
    else{
        const ids = tasks.map(task => task.id);
        const maxIds = Math.max(...ids)
        return maxIds+1; 
    }  
}

function findTaskIndex(tasks,id){
    
    const index = tasks.findIndex(item=>item.id === parseInt(id));
    return index;
}

function addTask(description){
    if (!description) {
        console.log("Error: Please provide a task description.");
        return;
    }
    const tasks = loadTasks();
    const newTask = {
        id:getNextId(tasks),
        description:description,
        status : 'todo',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    saveTasks(tasks)
    console.log(`Task added successfully (ID: ${newTask.id})`);
}

function listTasks(filterStatus){
    const validStatuses = ['todo', 'done', 'in-progress'];
    if (filterStatus && !validStatuses.includes(filterStatus)) {
        console.log(`Error: Invalid status "${filterStatus}". Use todo, done, or in-progress.`);
        return;
    }
    const tasks = loadTasks()
    let tasksToShow;
    if(filterStatus){
        tasksToShow = tasks.filter(item=>filterStatus === item.status)
    }
    else{
        tasksToShow=tasks;
    }
    tasksToShow.forEach(element => {
        console.log(element)
    });
}

function markStatus(id, newStatus){
    if (!id) {
        console.log("Error: Please provide a id.");
        return;
    }
    const tasks = loadTasks();
    const index = findTaskIndex(tasks,id);
    if(index==-1){
        console.log("Task not found");
        return;
    }
    else{
        tasks[index].status = newStatus;
        tasks[index].updatedAt = new Date().toISOString()
        saveTasks(tasks);
    }
    console.log("Task marked")
}

function updateTasks(id, newDescription){
    if (!id) {
        console.log("Error: Please provide a id.");
        return;
    }
    if (!newDescription) {
        console.log("Error: Please provide a task description.");
        return;
    }
    
    const tasks = loadTasks();
    const index = findTaskIndex(tasks,id);
    if(index==-1){
        console.log("Task not found");
        return;
    }
    else{
        tasks[index].description = newDescription
        tasks[index].updatedAt = new Date().toISOString()
        saveTasks(tasks);
        console.log("Tasks updated successfully")
    }
    
}

function deleteTask(id){
    if (!id) {
        console.log("Error: Please provide a id.");
        return;
    }
    const tasks = loadTasks();
    const index = findTaskIndex(tasks,id);
    if(index==-1){
        console.log("Task not found");
        return;
    }
    else{
        tasks.splice(index,1)
        saveTasks(tasks);
        console.log("Tasks deleted successfully")
    }
}

let commandMatched = false;

if(command=="add"){
    addTask(commandArgs[0]);
    commandMatched=true;
}

if(command=="list"){
    listTasks(commandArgs[0])
    commandMatched=true;
}

if (command == "mark-done") {
  markStatus(commandArgs[0], 'done');
  commandMatched=true;
}

if (command == "mark-in-progress") {
  markStatus(commandArgs[0], 'in-progress');
  commandMatched=true;
}

if (command == "update") {
  updateTasks(commandArgs[0], commandArgs[1]);
  commandMatched=true;
}

if (command == "delete") {
  deleteTask(commandArgs[0]);
  commandMatched=true;
}

if (!commandMatched) {
  console.log(`Error: Unknown command "${command}"`);
}

