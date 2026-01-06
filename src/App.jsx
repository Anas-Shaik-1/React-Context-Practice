import React, { useEffect, useState } from "react";
import { TodoProvider } from "./context/todoContext";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

const App = () => {
    const [todos, setTodos] = useState(() => {
        const storedData = localStorage.getItem("todosData");
        return storedData ? JSON.parse(storedData) : [];
    });

    const addTodo = (todo) => {
        const id = Date.now();
        setTodos((prev) => [{ id, todo, completed: false }, ...prev]);
        console.log(todos);
    };
    const updateTodo = (id, newTodo) => {
        setTodos((prevTodos) =>
            prevTodos.map((prevTodo) =>
                prevTodo.id === id
                    ? { ...prevTodo, todo: newTodo, completed: false }
                    : prevTodo
            )
        );
        console.log(newTodo);
    };
    const deleteTodo = (id) => {
        setTodos((prevTodos) =>
            prevTodos.filter((prevTodo) => prevTodo.id != id)
        );
    };
    const toggleTodoCompleted = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((prevTodo) =>
                prevTodo.id == id
                    ? { ...prevTodo, completed: !prevTodo.completed }
                    : prevTodo
            )
        );
    };

    useEffect(() => {
        console.log(todos);

        localStorage.setItem("todosData", JSON.stringify(todos));
    }, [todos]);
    return (
        <TodoProvider
            value={{
                todos,
                addTodo,
                updateTodo,
                deleteTodo,
                toggleTodoCompleted,
            }}
        >
            <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">
                        Manage Your Todos
                    </h1>
                    <div className="mb-4">
                        {/* Todo form goes here */}
                        <TodoForm />
                    </div>
                    <div className="flex flex-col items-center pb-2 gap-y-3 ">
                        {/*Loop and Add TodoItem here */}
                        {todos.map((todo) => (
                            <TodoItem todo={todo} key={todo.id} />
                        ))}
                    </div>
                </div>
            </div>
        </TodoProvider>
    );
};

export default App;
