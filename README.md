# Todo Project with higher complexity

This is a simple Todo project but The Instructor implemented the context API.

## Features

-   Avoided Prop Drilling used Context API.
-   Made the input field editable if the Task is incomplete.
-   The Edit Button turn into save button when we are editing the todo.
-   When the task is completed the task is strike and The edit button gets disabled

## Key Learnings

```js
useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todosData"));
    if (todos && todos.length > 0) {
        setTodos(todos);
    }
}, []);
```

Here in this case the code is completely ok. But the eslint.config shows warning like the component rerenders infinite times and sets the state.

To prevent this we use the Lazy Loading which is

```js
useState(() => {
    const storedData = localStorage.getItem("todosData");
    return storedData ? JSON.parse(storedData) : [];
});
```

-   `array.filter` for deleting array
-   `array.map` for updating array

## Project Images

### Initial Stage

![](images/initial-stage.png)

### Task added

![](images/todo-added.png)

| Editable Task                | Edited Task                 |
| ---------------------------- | --------------------------- |
| ![](images/editing-todo.png) | ![](images/edited-todo.png) |

### Task Deleted

![](images/todo-added.png)
