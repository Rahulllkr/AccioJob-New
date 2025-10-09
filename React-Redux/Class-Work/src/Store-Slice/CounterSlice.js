import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({

    name:"count",
    initialState:0,
    reducers:{
        increment: (state,action) => {
            return state + 1;
        },
        reset: (state,action) => {
            return 0;
        },
        decrement: (state,action) => {
            return state - 1;
        }
    }
})


export const {increment,reset,decrement} = CounterSlice.actions

export default CounterSlice.reducer
