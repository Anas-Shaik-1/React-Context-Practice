import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

const AddTodo = () => {
    const [input, setInput] = useState("");

    const dispatch = useDispatch();

    const addTodoHandler = (e) => {
        e.preventDefault();
        dispatch(addTodo(input));
        setInput("");
    };
    return (
        <form onSubmit={addTodoHandler} className="">
            <h1 className="text-center mb-2 text-2xl font-semibold ">
                ToDo Using Redux-Tool-Kit
            </h1>
            <div className="flex gap-1">
                <input
                    type="text"
                    className="block w-full rounded-md px-3 py-1.5 text-base  outline-1 -outline-offset-1 outline-black/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 "
                    placeholder="Enter a Todo..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button
                    type="submit"
                    className="w-20 rounded-md bg-indigo-500 px-3 py-1 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                    Add
                </button>
            </div>
        </form>
    );
};

export default AddTodo;
