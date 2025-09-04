import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState(""); // ✅ better spelling

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim()) {
      addTask({
        id: Date.now(),
        title,
        description,  // ✅ fixed key name
        completed: false,
      });
      setTitle("");
      setDescription("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
        className="shadow appearance-none border rounded w-full py-2 px-3 mx-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
      />

      <textarea
        value={description} // ✅ controlled input
        onChange={(e) => setDescription(e.target.value)} // ✅ update state
        placeholder="Description"
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
      />

      <button
        type="submit"
        className="bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
