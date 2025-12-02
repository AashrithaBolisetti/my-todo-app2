import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  // Add new task
  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  // Toggle complete
  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  // Start editing
  const editTask = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text);
  };

  // Save edited task
  const saveTask = (index) => {
    if (editText.trim() === "") return;

    const newTasks = [...tasks];
    newTasks[index].text = editText;
    setTasks(newTasks);

    setEditIndex(null);
    setEditText("");
  };

  // Delete task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>My To-Do App</h1>

      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
        style={{
          padding: "8px",
          width: "200px",
          borderRadius: "5px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={addTask}
        style={{
          padding: "8px 15px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add Task
      </button>

      <h2 style={{ marginTop: "30px" }}>Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks added yet</p>
      ) : (
        tasks.map((t, index) => (
          <div
            key={index}
            style={{
              marginBottom: "10px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleComplete(index)}
            />

            {/* Edit Mode */}
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={{ padding: "5px", borderRadius: "5px" }}
                />

                <button
                  onClick={() => saveTask(index)}
                  style={{ padding: "5px 10px", cursor: "pointer" }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                {/* Task text */}
                <span
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                  }}
                >
                  {t.text}
                </span>

                {/* Edit Button */}
                <button
                  onClick={() => editTask(index)}
                  style={{ padding: "5px 10px", cursor: "pointer" }}
                >
                  Edit
                </button>
              </>
            )}

            {/* Delete Button */}
            <button
              onClick={() => deleteTask(index)}
              style={{
                padding: "5px 10px",
                cursor: "pointer",
                backgroundColor: "#ff4d4d",
                color: "white",
                borderRadius: "5px",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}

      <h3 style={{ marginTop: "20px" }}>
        Completed Tasks: {tasks.filter((t) => t.completed).length}
      </h3>
    </div>
  );
}

export default App;
