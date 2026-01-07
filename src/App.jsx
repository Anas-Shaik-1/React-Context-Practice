import React from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

const App = () => {
    return (
        <div className="h-screen w-full mt-10">
            <div className=" overflow-hidden rounded-lg ring ring-gray-400 p-2  w-xl mx-auto">
                <AddTodo />
                <Todos />
            </div>
        </div>
    );
};

export default App;
