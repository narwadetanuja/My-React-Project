
import { useState } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add a new task
  function addTask() {

    if (task.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  // Complete a task
  function completeTask(id) {

    const updatedTasks = tasks.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    );

    setTasks(updatedTasks);
  }

  // Delete a task
  function deleteTask(id) {

    const updatedTasks = tasks.filter(
      (item) => item.id !== id
    );

    setTasks(updatedTasks);
  }

  return (
    <div className="container">

      <div className="app-card">

        <h1>My Daily Tasks</h1>

        <p className="subtitle">
          Make today productive!
        </p>

        <div className="input-area">

          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>
            Add
          </button>

        </div>

        <h3>
          Total Tasks: {tasks.length}
        </h3>

        <div className="task-list">

          {tasks.length === 0 ? (
            <p className="empty">
              No tasks yet. Add your first task!
            </p>
          ) : (

            tasks.map((item) => (

              <div className="task" key={item.id}>

                <span
                  className={
                    item.completed ? "completed" : ""
                  }
                >
                  {item.name}
                </span>

                <div className="actions">

                  <button
                    className="done"
                    onClick={() => completeTask(item.id)}
                  >
                    {item.completed ? "Undo" : "Done"}
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteTask(item.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default App;
