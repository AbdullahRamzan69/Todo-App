import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  completeTodo,
  updateTodo,
  removeTodo,
} from "../features/todo/TodoSlice.js";

function AddTodo() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos);

  const [input, setInput] = useState("");

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodoHandler = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    dispatch(addTodo(input.trim()));
    setInput("");
  };

  const handleUpdate = (id) => {
    if (!editText.trim()) return;

    dispatch(
      updateTodo({
        id,
        text: editText.trim(),
      })
    );

    setEditId(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white px-4 py-10">

      <div className="flex justify-center mb-8">
        <form
          onSubmit={addTodoHandler}
          className="flex gap-3 bg-gray-800 p-4 rounded-xl shadow-lg"
        >
          <input
            type="text"
            placeholder="Enter a Todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-gray-900 text-white px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-indigo-500 w-72"
          />

          <button
            type="submit"
            disabled={!input.trim()}
            className={`px-5 py-2 rounded-md transition font-medium ${
              input.trim()
                ? "bg-indigo-500 hover:bg-indigo-600"
                : "bg-gray-600 cursor-not-allowed"
            }`}
          >
            Add
          </button>
        </form>
      </div>

      <div className="max-w-2xl mx-auto space-y-4">

        {todos.length === 0 ? (
          <p className="text-center text-gray-400">
            No todos yet
          </p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between bg-gray-800 p-4 rounded-xl shadow-md hover:bg-gray-750 transition"
            >

              <div className="flex-1">
                {editId === todo.id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full px-3 py-2 rounded text-black outline-none"
                  />
                ) : (
                  <span
                    className={`text-lg ${
                      todo.completed
                        ? "line-through text-gray-400"
                        : ""
                    }`}
                  >
                    {todo.text}
                  </span>
                )}
              </div>

              <div className="flex gap-2 ml-4">

                <button
                  onClick={() =>
                    dispatch(completeTodo(todo.id))
                  }
                  className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-md text-sm"
                >
                  ✔
                </button>

                {editId === todo.id ? (
                  <button
                    onClick={() => handleUpdate(todo.id)}
                    className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded-md text-sm"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditId(todo.id);
                      setEditText(todo.text);
                    }}
                    className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded-md text-sm"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() =>
                    dispatch(removeTodo(todo.id))
                  }
                  className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default AddTodo;