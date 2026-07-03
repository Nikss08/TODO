/**
 * taskApi.js
 * -----------------------------------------------------------------------
 * Mock REST-style API layer backed by localStorage.
 * Every function returns a Promise, matching the shape a real Express/
 * MongoDB backend would return (fetch('/api/tasks') etc). Swap the body
 * of each function for a real fetch() call later — nothing else in the
 * app needs to change because components only ever talk to this file.
 * -----------------------------------------------------------------------
 */

const STORAGE_KEY = "mission-log:tasks";
const NETWORK_DELAY = 250;

const seedTasks = () => ([
  {
    id: crypto.randomUUID(),
    title: "Finish GTU Software Engineering revision",
    notes: "Unit 1 — process models",
    category: "daily",
    assignee: "me",
    priority: "high",
    done: false,
    createdAt: new Date().toISOString(),
    dueDate: new Date().toISOString().slice(0, 10),
  },
  {
    id: crypto.randomUUID(),
    title: "Deploy portfolio to custom domain",
    notes: "Configure Gmail creds for Nodemailer",
    category: "monthly",
    assignee: "me",
    priority: "medium",
    done: false,
    createdAt: new Date().toISOString(),
    dueDate: new Date().toISOString().slice(0, 10),
  },
  {
    id: crypto.randomUUID(),
    title: "Ship BattleZone v2 with power-ups",
    notes: "Add loot drops + new bot behaviour",
    category: "yearly",
    assignee: "friend",
    priority: "low",
    done: false,
    createdAt: new Date().toISOString(),
    dueDate: new Date().toISOString().slice(0, 10),
  },
]);

function read() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seeded = seedTasks();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
  return JSON.parse(raw);
}

function write(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

const delay = (value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), NETWORK_DELAY));

export const taskApi = {
  /** GET /api/tasks?category=&assignee= */
  async getTasks({ category, assignee } = {}) {
    let tasks = read();
    if (category && category !== "all") {
      tasks = tasks.filter((t) => t.category === category);
    }
    if (assignee && assignee !== "all") {
      tasks = tasks.filter((t) => t.assignee === assignee);
    }
    return delay(tasks);
  },

  /** POST /api/tasks */
  async createTask(payload) {
    const tasks = read();
    const newTask = {
      id: crypto.randomUUID(),
      title: payload.title,
      notes: payload.notes || "",
      category: payload.category || "daily",
      assignee: payload.assignee || "me",
      priority: payload.priority || "medium",
      done: false,
      createdAt: new Date().toISOString(),
      dueDate: payload.dueDate || new Date().toISOString().slice(0, 10),
    };
    tasks.unshift(newTask);
    write(tasks);
    return delay(newTask);
  },

  /** PATCH /api/tasks/:id */
  async updateTask(id, changes) {
    const tasks = read();
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error("Task not found");
    tasks[idx] = { ...tasks[idx], ...changes };
    write(tasks);
    return delay(tasks[idx]);
  },

  /** DELETE /api/tasks/:id */
  async deleteTask(id) {
    const tasks = read().filter((t) => t.id !== id);
    write(tasks);
    return delay({ id });
  },
};
