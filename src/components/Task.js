import React from "react";

function Task({ task, toggleComplete, deleteTask }) {
  return (
<div className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-md outline outline-black/5 dark:bg-gray-800 mt-3">
  {/* Checkbox */}
  <input
    type="checkbox"
    checked={task.completed}
    onChange={() => toggleComplete(task.id)}
    className="mr-2 rounded bg-black"
  />

  {/* Text content */}
  <div className="flex-1">
    <span className={task.completed ? "line-through" : ""}>
      {task.title}
    </span>
    <p className="text-gray-500">{task.description}</p>
  </div>

  {/* Delete button */}
  <button
    onClick={() => deleteTask(task.id)}
    className="mx-3 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded focus:outline-none focus:shadow-outline"
  >
    Delete
  </button>
</div>
      
  );
}

export default Task;
