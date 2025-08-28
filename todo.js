function addTask() {
    const memberName = document.getElementById("memberName").value;
    const taskDescription = document.getElementById("taskDescription").value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;
                 
    if (memberName && taskDescription && dueDate) {
        const taskRow = document.createElement("tr");
        taskRow.innerHTML = `
            <td>${memberName}</td>
            <td>${taskDescription}</td>
            <td>${
                priority === "high"
                    ? "High Priority"
                    : priority === "medium"
                    ? "Medium Priority"
                    : "Low Priority"
            }</td>
            <td>${dueDate}</td>
            <td>
                <button class="mark-button" onclick="markComplete(this)">Mark Done</button>
                <button class="delete-button" onclick="this.closest('tr').remove()">Remove</button>
            </td>
        `;
        
        // Add priority data attribute for sorting
        taskRow.setAttribute('data-priority', priority);
        
        // Insert task in correct position based on priority
        insertTaskByPriority(taskRow, priority);
        
        clearForm();
        document.querySelector(".form-container").classList.remove("active");
    } else {
        alert("Please fill in all fields!");
    }
}

function insertTaskByPriority(taskRow, priority) {
    const taskList = document.getElementById("taskList");
    const existingRows = taskList.getElementsByTagName("tr");
    
    // Priority order: high = 1, medium = 2, low = 3
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    const newTaskPriority = priorityOrder[priority];
    
    // Find the correct position to insert
    let insertPosition = null;
    
    for (let i = 0; i < existingRows.length; i++) {
        const rowPriority = existingRows[i].getAttribute('data-priority');
        const rowPriorityOrder = priorityOrder[rowPriority];
        
        if (newTaskPriority < rowPriorityOrder) {
            insertPosition = existingRows[i];
            break;
        }
    }
    
    // Insert the task row
    if (insertPosition) {
        taskList.insertBefore(taskRow, insertPosition);
    } else {
        taskList.appendChild(taskRow);
    }
}

function markComplete(button) {
    const row = button.closest('tr');
    if (row.classList.contains('completed-task')) {
        // If already completed, mark as pending
        row.classList.remove('completed-task');
        button.textContent = 'Mark Done';
        button.style.backgroundColor = '#27ae60';
    } else {
        // Mark as completed
        row.classList.add('completed-task');
        button.textContent = 'Completed';
        button.style.backgroundColor = '#95a5a6';
    }
}

function clearForm() {
    document.getElementById("memberName").value = "";
    document.getElementById("taskDescription").value = "";
    document.getElementById("priority").value = "high";
    document.getElementById("dueDate").value = "";
}