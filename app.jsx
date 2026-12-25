import React, { useState, useEffect } from "react";
import "./App.css";

// 1. Header Component
function Header() {
  return (
    <header className="header">
      <h1>TaskFlow</h1>
      <p>Smart Task Management</p>
    </header>
  );
}

// 2. Statistics Component
function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="stats">
      <div className="stat-card">
        <h3>{total}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{completed}</h3>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h3>{pending}</h3>
        <p>Pending</p>
      </div>
    </div>
  );
}

// 3. Task Form Component
function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(title);
    setTitle("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="submit">+ Add Task</button>
    </form>
  );
}

// 4. Task Card Component
function TaskCard({ task, toggleTask, deleteTask }) {
  return (
    <div className="task-card">
      <div className="task-info">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <span className={task.completed ? "done" : ""}>
          {task.title}
        </span>
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}

// 5. Task List Component
function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div className="task-list">
      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p className="empty">No tasks found. Add a new task!</p>
      ) : (
        tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))
      )}
    </div>
  );
}

// Main App Component
function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");

    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Complete React assignment", completed: false },
      { id: 2, title: "Learn JavaScript concepts", completed: true },
      { id: 3, title: "Prepare project report", completed: false }
    ];
  });

  const [filter, setFilter] = useState("All");

  // Save tasks in Local Storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = (title) => {
    if (!title.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: title,
        completed: false
      }
    ]);
  };

  // Complete Task
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Filter Tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  return (
    <div className="app">
      <Header />

      <main className="container">
        <div className="welcome">
          <h2>My Task Board</h2>
          <p>Organize your work and achieve your goals.</p>
        </div>

        <Stats tasks={tasks} />

        <TaskForm addTask={addTask} />

        <div className="filter-buttons">
          {["All", "Pending", "Completed"].map(item => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <TaskList
          tasks={filteredTasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;