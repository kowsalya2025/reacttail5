import React from "react";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-2 border rounded hover:bg-gray-100">
      <div
        className={`cursor-pointer ${todo.completed ? "line-through text-gray-400" : ""}`}
        onClick={onToggle}
      >
        {todo.text}
      </div>
      <button
        className="px-2 py-1 text-red-500 hover:text-red-700"
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  );
}
