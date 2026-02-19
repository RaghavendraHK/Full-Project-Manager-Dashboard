let projects = JSON.parse(localStorage.getItem("projects")) || [];

function addProject() {
    const name = document.getElementById("projectName").value;
    if (!name) return alert("Enter project name");

    projects.push({ name, tasks: [] });
    document.getElementById("projectName").value = "";
    saveAndRender();
}

function addTask(index) {
    const taskName = prompt("Enter task name");
    if (!taskName) return;

    projects[index].tasks.push({ name: taskName, completed: false });
    saveAndRender();
}

function toggleTask(pIndex, tIndex) {
    projects[pIndex].tasks[tIndex].completed =
        !projects[pIndex].tasks[tIndex].completed;
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem("projects", JSON.stringify(projects));
    render();
}

function render() {
    const list = document.getElementById("projectList");
    list.innerHTML = "";

    let totalTasks = 0;
    let completedTasks = 0;

    projects.forEach((project, pIndex) => {
        const div = document.createElement("div");
        div.className = "project";
        div.innerHTML = `<h3>${project.name}</h3>`;

        project.tasks.forEach((task, tIndex) => {
            totalTasks++;
            if (task.completed) completedTasks++;

            div.innerHTML += `
        <div class="task">
          <span style="text-decoration:${task.completed ? 'line-through' : 'none'}">
            ${task.name}
          </span>
          <input type="checkbox" ${task.completed ? 'checked' : ''}
            onclick="toggleTask(${pIndex},${tIndex})">
        </div>`;
        });

        div.innerHTML += `<button onclick="addTask(${pIndex})">+ Add Task</button>`;
        list.appendChild(div);
    });

    document.getElementById("totalProjects").innerText = projects.length;
    document.getElementById("totalTasks").innerText = totalTasks;
    document.getElementById("completedTasks").innerText = completedTasks;
}

render();
