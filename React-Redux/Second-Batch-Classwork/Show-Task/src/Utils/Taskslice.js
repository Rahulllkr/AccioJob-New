import { createSlice } from "@reduxjs/toolkit";
import Task from "../Components/Task";

const TaskSlice = createSlice({
    name:"mytask",
    initialState:[],
    reducers:{
        addText: (state,action) => {
           state.push(action.payload) 
           console.log(state)
        },
    }
})


export const {addText} = TaskSlice.actions
export default TaskSlice.reducer