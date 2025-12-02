import React from "react";

export default function TodoItem({ task, onDelete, onToggle, onEdit }) {
  return (
    <div className={"todo-item " + (task.completed ? "completed" : "")}>
      <div className="left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          aria-label={`Mark ${task.text} ${task.completed ? "incomplete" : "complete"}`}
        />
      </div>

      <div className="body">
        <div className="text">{task.text}</div>
        <div className="meta">
          <small>{new Date(task.createdAt).toLocaleString()}</small>
        </div>
      </div>

      <div className="actions">
        <button className="btn small" onClick={onEdit}>
          Edit
        </button>
        <button className="btn small danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
