// Array to store tasks for the alarm to check
let tasks = [];

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskDate = document.getElementById('taskDate');
    const taskTime = document.getElementById('taskTime');
    const taskList = document.getElementById('taskList');

    if (taskInput.value === "" || taskDate.value === "" || taskTime.value === "") {
        alert("Please fill in all fields (Task, Date, and Time)");
        return;
    }

    // Create a unique ID for each task
    const taskId = Date.now();

    // Add task object to our array
    const newTask = {
        id: taskId,
        name: taskInput.value,
        alarmTime: `${taskDate.value}T${taskTime.value}`, // Format: YYYY-MM-DDTHH:MM
        notified: false
    };
    tasks.push(newTask);

    // Create UI element
    const li = document.createElement('li');
    li.setAttribute('data-id', taskId);
    li.innerHTML = `
        <span>
            <strong>${newTask.name}</strong><br>
            <small>⏰ ${taskDate.value} ${taskTime.value}</small>
        </span>
        <button class="delete-btn" onclick="deleteTask(${taskId})">Delete</button>
    `;

    taskList.appendChild(li);
    
    // Clear inputs
    taskInput.value = "";
}

// Function to delete task from list and array
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    const element = document.querySelector(`[data-id="${id}"]`);
    if (element) element.remove();
}

// THE ALARM ENGINE: Checks every 1 second
setInterval(() => {
    const now = new Date();
    // Format current time to match input format (YYYY-MM-DDTHH:MM)
    const currentDateTime = now.getFullYear() + "-" + 
        String(now.getMonth() + 1).padStart(2, '0') + "-" + 
        String(now.getDate()).padStart(2, '0') + "T" + 
        String(now.getHours()).padStart(2, '0') + ":" + 
        String(now.getMinutes()).padStart(2, '0');

    tasks.forEach(task => {
        if (task.alarmTime === currentDateTime && !task.notified) {
            playAlarm(task.name);
            task.notified = true; // Prevents the alarm from firing multiple times in the same minute
        }
    });
}, 1000);

function playAlarm(taskName) {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    
    // Play() returns a "Promise"
    audio.play().then(() => {
        // Sound played successfully!
        alert("⏰ ALARM: " + taskName);
    }).catch(error => {
        // Sound was blocked by the browser
        console.log("Sound blocked. Showing alert instead.");
        alert("⏰ ALARM (Muted): " + taskName + "\n(Click the page to enable sound for next time)");
    });
}