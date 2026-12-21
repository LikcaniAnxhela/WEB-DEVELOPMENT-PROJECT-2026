
const USERS_KEY = "studysphere_users";
const SESSION_KEY = "studysphere_current_user";
const TASKS_KEY = "studysphere_tasks_";

// USER FUNCTIONS

function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function getCurrentUser() {
    return sessionStorage.getItem(SESSION_KEY);
}

function getTasks() {
    const email = getCurrentUser();

    if (!email) return [];

    return JSON.parse(
        localStorage.getItem(TASKS_KEY + email) || "[]"
    );
}

function saveTasks(tasks) {
    const email = getCurrentUser();

    if (email) {
        localStorage.setItem(
            TASKS_KEY + email,
            JSON.stringify(tasks)
        );
    }
}

async function hashPassword(password) {
    const data = new TextEncoder().encode(password);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

function showMessage(form, message, isError = false) {
    let element = form.querySelector(".form-message");

    if (!element) {
        element = document.createElement("p");
        element.className = "form-message";
        form.appendChild(element);
    }

    element.textContent = message;
    element.style.color = isError ? "#C62828" : "#2E7D32";
}

function createId() {
    return crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString();
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// PAGE PROTECTION

const page = window.location.pathname.split("/").pop();

if (
    !["index.html", "register.html", ""].includes(page) &&
    !getCurrentUser()
) {
    window.location.href = "index.html";
}

// REGISTRATION

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", async event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            showMessage(registerForm, "Passwords do not match.", true);
            return;
        }

        const users = getUsers();

        if (users.some(user => user.email === email)) {
            showMessage(registerForm, "This email is already registered.", true);
            return;
        }

        const passwordHash = await hashPassword(password);

        users.push({
            name,
            email,
            passwordHash
        });

        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        sessionStorage.setItem(SESSION_KEY, email);

        window.location.href = "dashboard.html";
    });
}

// LOGIN

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", async event => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const user = getUsers().find(account => account.email === email);

        if (!user) {
            showMessage(loginForm, "Account not found. Please register first.", true);
            return;
        }

        const passwordHash = await hashPassword(password);

        if (passwordHash !== user.passwordHash) {
            showMessage(loginForm, "Incorrect password.", true);
            return;
        }

        sessionStorage.setItem(SESSION_KEY, email);
        window.location.href = "dashboard.html";
    });
}

// LOG OUT

document.querySelectorAll('a[href="index.html"]').forEach(link => {
    if (page !== "index.html") {
        link.addEventListener("click", event => {
            event.preventDefault();
            sessionStorage.removeItem(SESSION_KEY);
            window.location.href = "index.html";
        });
    }
});

// ADD TASK

const taskForm = document.getElementById("task-form");

if (taskForm) {
    taskForm.addEventListener("submit", event => {
        event.preventDefault();

        const task = {
            id: createId(),
            name: document.getElementById("task-name").value.trim(),
            subject: document.getElementById("subject").value.trim(),
            description: document.getElementById("description").value.trim(),
            deadline: document.getElementById("deadline").value,
            priority: document.getElementById("priority").value,
            status: document.getElementById("status").value
        };

        const tasks = getTasks();
        tasks.push(task);
        saveTasks(tasks);

        window.location.href = "tasks.html";
    });
}

// EDIT TASK

const editTaskForm = document.getElementById("edit-task-form");

if (editTaskForm) {
    const taskId = new URLSearchParams(window.location.search).get("id");
    const tasks = getTasks();
    const task = tasks.find(item => item.id === taskId);

    if (!task) {
        window.location.href = "tasks.html";
    } else {
        document.getElementById("task-name").value = task.name;
        document.getElementById("subject").value = task.subject;
        document.getElementById("description").value = task.description;
        document.getElementById("deadline").value = task.deadline;
        document.getElementById("priority").value = task.priority;
        document.getElementById("status").value = task.status;

        editTaskForm.addEventListener("submit", event => {
            event.preventDefault();

            task.name = document.getElementById("task-name").value.trim();
            task.subject = document.getElementById("subject").value.trim();
            task.description = document.getElementById("description").value.trim();
            task.deadline = document.getElementById("deadline").value;
            task.priority = document.getElementById("priority").value;
            task.status = document.getElementById("status").value;

            saveTasks(tasks);
            window.location.href = "tasks.html";
        });
    }
}

// TASK LIST AND FILTERS

const tasksTableBody = document.getElementById("tasks-table-body");

if (tasksTableBody) {
    const priorityFilter = document.getElementById("priority-filter");
    const deadlineFilter = document.getElementById("deadline-filter");

    function renderTasks() {
        let tasks = getTasks();

        if (priorityFilter.value !== "all") {
            tasks = tasks.filter(task =>
                task.priority.toLowerCase() === priorityFilter.value
            );
        }

        if (deadlineFilter.value) {
            tasks = tasks.filter(task =>
                task.deadline === deadlineFilter.value
            );
        }

        tasksTableBody.innerHTML = "";

        if (tasks.length === 0) {
            tasksTableBody.innerHTML =
                '<tr><td colspan="6">No tasks found.</td></tr>';
            return;
        }

        tasks.forEach(task => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${escapeHTML(task.name)}</td>
                <td>${escapeHTML(task.subject)}</td>
                <td>${escapeHTML(task.deadline)}</td>
                <td>${escapeHTML(task.priority)}</td>
                <td>${escapeHTML(task.status)}</td>
                <td>
                    <a href="edit-task.html?id=${encodeURIComponent(task.id)}">Edit</a>
                    <button type="button" data-delete="${escapeHTML(task.id)}">
                        Delete
                    </button>
                </td>
            `;

            tasksTableBody.appendChild(row);
        });
    }

    document.getElementById("filter-button")
        .addEventListener("click", renderTasks);

    document.getElementById("clear-filters")
        .addEventListener("click", () => {
            priorityFilter.value = "all";
            deadlineFilter.value = "";
            renderTasks();
        });

    tasksTableBody.addEventListener("click", event => {
        const button = event.target.closest("[data-delete]");

        if (!button) return;

        if (confirm("Are you sure you want to delete this task?")) {
            const updatedTasks = getTasks().filter(
                task => task.id !== button.dataset.delete
            );

            saveTasks(updatedTasks);
            renderTasks();
        }
    });

    renderTasks();
}

// DASHBOARD

const dashboard = document.getElementById("dashboard");

if (dashboard) {

    // PERSONALIZED GREETING

    const currentEmail = getCurrentUser();

    const currentUser = getUsers().find(
        user => user.email === currentEmail
    );

    const welcomeMessage = document.getElementById("welcome-message");

    if (welcomeMessage && currentUser) {
        welcomeMessage.textContent = `Hello, ${currentUser.name}! 👋`;
    }

    // TASK STATISTICS

    const tasks = getTasks();

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const pending = tasks.filter(
        task => task.status !== "Completed"
    ).length;

    const rate = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const statistics = dashboard.querySelectorAll(".stat-card p");

    if (statistics.length >= 4) {
        statistics[0].textContent = total;
        statistics[1].textContent = pending;
        statistics[2].textContent = completed;
        statistics[3].textContent = rate + "%";
    }

    // LIVE PROGRESS BAR

    const progressFill = document.getElementById("progress-fill");
    const progressPercentage = document.getElementById("progress-percentage");
    const progressText = document.getElementById("progress-text");
    const progressBar = document.getElementById("progress-bar");

    if (progressFill) {
        progressFill.style.width = rate + "%";
    }

    if (progressPercentage) {
        progressPercentage.textContent = rate + "%";
    }

    if (progressText) {
        progressText.textContent =
            `${completed} of ${total} tasks completed`;
    }

    if (progressBar) {
        progressBar.setAttribute("aria-valuenow", rate);
    }

    // UPCOMING TASKS

    const upcomingBody = document.querySelector("#upcoming-tasks tbody");

    if (upcomingBody) {
        upcomingBody.innerHTML = "";

        const upcomingTasks = tasks
            .filter(task => task.status !== "Completed")
            .sort((a, b) => a.deadline.localeCompare(b.deadline))
            .slice(0, 5);

        if (upcomingTasks.length === 0) {
            upcomingBody.innerHTML =
                '<tr><td colspan="5">You are all caught up! No upcoming tasks. 🎉</td></tr>';
        } else {
            upcomingTasks.forEach(task => {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${escapeHTML(task.name)}</td>
                    <td>${escapeHTML(task.subject)}</td>
                    <td>${escapeHTML(task.deadline)}</td>
                    <td>${escapeHTML(task.priority)}</td>
                    <td>${escapeHTML(task.status)}</td>
                `;

                upcomingBody.appendChild(row);
            });
        }
    }
}
