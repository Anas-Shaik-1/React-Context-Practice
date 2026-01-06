import React, { useState } from "react";
import useTodos from "../context/todoContext";

const TodoForm = () => {
    const [todo, setTodo] = useState("");

    const { addTodo } = useTodos();

    const handleAddTodo = (e) => {
        e.preventDefault();
        // todo.length > 0 && addTodo(todo);
        if (!todo) return;
        addTodo(todo[0].toUpperCase() + todo.slice(1));
        setTodo("");
    };
    return (
        <form className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                onChange={(e) => setTodo(e.target.value)}
                value={todo}
            />
            <button
                type="submit"
                onClick={handleAddTodo}
                className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0"
            >
                Add
            </button>
        </form>
    );
};

export default TodoForm;
