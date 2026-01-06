import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: "1",
            todoMsg: "Create This App",
            completed: false,
        },
    ],
    addTodo: (todo) => {},
    deleteTodo: (id) => {},
    updateTodo: (todo, id) => {},
    toggleTodoCompleted: (id) => {},
});

export const TodoProvider = TodoContext.Provider;

export default function useTodos() {
    return useContext(TodoContext);
}
