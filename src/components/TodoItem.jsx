import { useState } from "react";
import useTodos from "../context/todoContext";

function TodoItem({ todo }) {
    const { updateTodo, toggleTodoCompleted, deleteTodo } = useTodos();

    const [todoMsg, setTodoMsg] = useState(todo.todo);

    const [isTodoEditable, setIsTodoEditable] = useState(false);

    const editTodo = () => {
        updateTodo(todo.id, todoMsg);
        setIsTodoEditable(false);
    };

    const toggleComplete = () => {
        toggleTodoCompleted(todo.id);
    };

    return (
        <div
            className={`flex border w-9/10 border-black/10 rounded-lg px-3 py-1 gap-x-3 shadow-sm  duration-300  text-black ${
                todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
            }`}
        >
            <input
                type="checkbox"
                className="cursor-pointer"
                checked={todo.completed}
                onChange={() => toggleComplete()}
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${
                    isTodoEditable
                        ? "border-black/10 px-2"
                        : "border-transparent"
                } ${todo.completed ? "line-through" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />
            {/* Edit, Save Button */}
            <button
                className="inline-flex w-7 h-7  rounded-lg text-xs border border-black/10 justify-center items-center bg-white/40 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>
            {/* Delete Todo Button */}
            <button
                className="inline-flex w-7 h-7 rounded-lg text-xs border border-black/10 justify-center items-center bg-white/40 hover:bg-gray-100 shrink-0"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
    );
}

export default TodoItem;
