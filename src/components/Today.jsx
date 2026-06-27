import { useState } from "react";
import { useApp } from "../context/AppContext";

function Today() {

  const {
    tasks,
    setTasks,
    notes,
    setNotes,
  } = useApp();

  const [newTask, setNewTask] = useState("");

  function toggleTask(id) {

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );

  }

  function deleteTask(id) {

    setTasks(
      tasks.filter((task) => task.id !== id)
    );

  }

  function addTask() {

    if (newTask.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask,
        done: false,
      },
    ]);

    setNewTask("");

  }

  return (

    <div className="today-card">

      <h2>📌 Today</h2>

      <div className="today-section">

        <h3>📝 Quick Notes</h3>

        <textarea
          rows="5"
          placeholder="Write today's notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

      </div>

      <div className="today-section">

        <h3>✅ Today's Tasks</h3>

        {tasks.map((task) => (

          <div
            key={task.id}
            className="task-row"
          >

            <label>

              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />

              <span
                style={{
                  textDecoration: task.done
                    ? "line-through"
                    : "none",
                }}
              >
                {task.text}
              </span>

            </label>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              ❌
            </button>

          </div>

        ))}

        <div className="add-task">

          <input
            type="text"
            placeholder="New task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />

          <button onClick={addTask}>
            Add
          </button>

        </div>

      </div>

    </div>

  );

}

export default Today;