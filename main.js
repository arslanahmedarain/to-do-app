


var inputBox = document.getElementById("task");
var list = document.getElementById("todoList");
var msg = document.getElementById("message");

// Add Task Function
function addTask() {
    var taskValue = inputBox.value.trim(); 

    if (taskValue === "") {
        msg.style.display = "block";
        return; 
    } else {
        msg.style.display = "none";
    }

    var li = document.createElement("li");

    var span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskValue;

    var actionDiv = document.createElement("div");
    actionDiv.className = "actions";

    var editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";
    editBtn.onclick = function () {
        editList(li, editBtn);
    }

    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "deleteBtn";
    delBtn.onclick = function () {
        li.remove();
    }

    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(actionDiv);
    
    list.appendChild(li);

    inputBox.value = ""; 
}

function editList(li, editBtn) {
    if (editBtn.textContent === "Edit") {
   
        var span = li.querySelector(".task-text");

       
        var input = document.createElement("input");
        input.type = "text";
        input.value = span.textContent;
        input.className = "editInput";

        
        li.replaceChild(input, span);

        editBtn.textContent = "Save";
    } else {
       
        var inputBox = li.querySelector(".editInput");

    
        var newSpan = document.createElement("span");
        newSpan.className = "task-text";
        newSpan.textContent = inputBox.value;

        
        li.replaceChild(newSpan, inputBox);

        editBtn.textContent = "Edit";
    }
}


function deleteAll() {
    list.innerHTML = "";
}