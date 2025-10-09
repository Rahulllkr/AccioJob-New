import { configureStore } from "@reduxjs/toolkit";
import TaskSliceReducer from './Taskslice'

const Store = configureStore({
    reducer :{
        task: TaskSliceReducer
    }
})

export default Store;