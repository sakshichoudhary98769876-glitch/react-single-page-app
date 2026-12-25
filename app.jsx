import React, { useState, useEffect } from "react";
import "./App.css";

// Header Component
function Header() {
  return (
    <header className="header">
      <h1>TaskFlow</h1>
      <p>Smart Task Management</p>
    </header>
  );
}

// Statistics Component
function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  return (
    <div className="stats">
      <div className="stat-card">
        <h2>{total}</h2>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h2>{completed}</h2>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h2>{pending}</h2>
        <p>Pending</p>
      </div>
    </div>
  );
}

// Task Form Component
function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") return;

    addTask(title.trim());
    setTitle("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your new task..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <button type="submit">+ Add Task</button>
    </form>
  );
}

// Task Card Component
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

// Task List Component
function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div className="task-list">
      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p className="empty">No tasks available. Add a new task!</p>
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

// Main Application
function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("taskflow-tasks");

      return savedTasks
        ? JSON.parse(savedTasks)
        : [
            { id: 1, title: "Complete React Assignment", completed: false },
            { id: 2, title: "Learn JavaScript", completed: true },
            { id: 3, title: "Prepare Project Report", completed: false }
          ];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("All");

  // Save tasks using useEffect
  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  function addTask(title) {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks(previous => [...previous, newTask]);
  }

  // Complete Task
  function toggleTask(id) {
    setTasks(previous =>
      previous.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete Task
  function deleteTask(id) {
    setTasks(previous =>
      previous.filter(task => task.id !== id)
    );
  }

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
        <section className="welcome">
          <h2>My Task Board</h2>
          <p>Organize your work and achieve your goals.</p>
        </section>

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