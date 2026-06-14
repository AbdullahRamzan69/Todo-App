import { configureStore } from "@reduxjs/toolkit";
import todoReducer from './src/features/todo/TodoSlice'
export const store = configureStore({
    reducer:todoReducer
})