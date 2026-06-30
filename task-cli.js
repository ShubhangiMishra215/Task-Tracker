const fs = require('fs')

const args = process.argv.slice(2)
const command = args[0]
const commandArgs= args.slice(1)

function loadTasks(){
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
    const tasks = loadTasks();
    const index = findTaskIndex(tasks,id);
    if(index==-1){
        console.log("Task not found");
    }
    else{
        tasks[index].description = newDescription
        tasks[index].updatedAt = new Date().toISOString()
        saveTasks(tasks);
        console.log("Tasks updated successfully")
    }
    
}

function deleteTask(id){
    const tasks = loadTasks();
    const index = findTaskIndex(tasks,id);
    if(index==-1){
        console.log("Task not found");
    }
    else{
        tasks.splice(index,1)
        saveTasks(tasks);
        console.log("Tasks deleted successfully")
    }
}

if(command=="add"){
    addTask(commandArgs[0]);
}

if(command=="list"){
    listTasks(commandArgs[0])
}

if (command == "mark-done") {
  markStatus(commandArgs[0], 'done');
}

if (command == "mark-in-progress") {
  markStatus(commandArgs[0], 'in-progress');
}

if (command == "update") {
  updateTasks(commandArgs[0], commandArgs[1]);
}

if (command == "delete") {
  deleteTask(commandArgs[0]);
}

