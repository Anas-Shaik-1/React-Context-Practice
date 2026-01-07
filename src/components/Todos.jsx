import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeTodo } from "../features/todo/todoSlice";

const Todos = () => {
    const todos = useSelector((state) => state.todos.todos);
    const dispatch = useDispatch();

    return (
        <div className="mt-4">
            <ul className="space-y-2">
                {todos.map((todo) => (
                    <li
                        key={todo.id}
                        className="flex items-center justify-between rounded-md bg-gray-50 px-3 py-2 shadow-sm outline-1 outline-black/10 mx-2"
                    >
                        <span className="text-sm text-gray-800">
                            {todo.text}
                        </span>

                        <button
                            onClick={() => dispatch(removeTodo(todo.id))}
                            className="rounded-md bg-red-500 px-1.5 py-1 text-xs font-semibold text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todos;
