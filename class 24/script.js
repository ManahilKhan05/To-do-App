function addtask(){
    const newTask = document.createElement('li')
    const taskList = document.getElementById('tasklist')
    taskList.appendChild(newTask)
    newTask.textContent = document.getElementById('input-task').value
    document.getElementById('input-task').value = ""
    deleteTask(newTask)
     
}

function deleteTask(newTask){
    const deleteBtn = document.createElement('button')
    deleteBtn.textContent = "Delete"
    newTask.appendChild(deleteBtn)
    deleteBtn.onclick = function(){
        newTask.remove()
    }
}