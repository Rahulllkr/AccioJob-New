import { createSlice,nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos:[{id:1,text:"Hello World"}]
}

const TodoSlice = createSlice({
    name:"Todo",
    initialState,
    reducers:{
        addTodo: (state,action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state,action) => {
            state.todos = state.todos.filter((todo) => 
            todo.id !== action.payload)
        },
    }  
})

export default TodoSlice.reducer
export const {addTodo,removeTodo} = TodoSlice.actions