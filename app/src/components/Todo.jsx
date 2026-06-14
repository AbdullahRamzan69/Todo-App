import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../features/todo/todoSlice";

function Todos() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <h2 className="text-xl font-bold text-white mb-4 text-center">
        Your Todos
      </h2>

      {todos.length === 0 ? (
        <p className="text-gray-400 text-center">
          No todos yet
        </p>
      ) : (
        <ul className="list-none space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-zinc-800 px-4 py-3 rounded-lg shadow"
            >
              <div className="text-white text-lg">
                {todo.text}
              </div>

              <button
                onClick={() =>
                  dispatch(removeTodo(todo.id))
                }
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Todos;