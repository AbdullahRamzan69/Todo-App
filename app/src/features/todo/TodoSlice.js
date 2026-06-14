    import { createSlice, nanoid } from "@reduxjs/toolkit";

    const initialState = {
    todos: [
        {
        text:"1st todo",
        id: nanoid(),
        completed: false,
        },
    ],
    };

    const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
        const todo = {
            id: nanoid(),
            text: action.payload,
            completed: false,
        };
        state.todos.push(todo);
        },
        removeTodo: (state, action) => {
        state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        },
        completeTodo: (state, action) => {
        const todo = state.todos.find((t) => t.id === action.payload);
        if (todo) {
            todo.completed = !todo.completed;
        }
        },
        updateTodo: (state, action) => {
        const { id, text } = action.payload;
        const todo = state.todos.find((t) => t.id === id);
        if (todo) {
            todo.text = text;
        }
        },
    },
    }); 

    export default todoSlice.reducer
    export const {addTodo,removeTodo,updateTodo,completeTodo} = todoSlice.actions