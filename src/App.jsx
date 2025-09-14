import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "./store/todoSlice";
import TodoItem from "./components/TodoItem";

export default function App() {
  const [task, setTask] = useState("");
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (task.trim() === "") return;
    dispatch(addTodo(task));
    setTask("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-white text-black p-8">
      <h1 className="text-3xl font-bold mb-6">Mini Project 2: Todo List</h1>

      <div className="flex mb-4 space-x-2 w-full max-w-md">
        <input
          type="text"
          value={task}
          onChange={e => setTask(e.target.value)}
          placeholder="Enter a task"
          className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      <div className="w-full max-w-md space-y-2">
        {todos.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => dispatch(toggleTodo(todo.id))}
            onDelete={() => dispatch(deleteTodo(todo.id))}
          />
        ))}
      </div>
    </div>
  );
}

