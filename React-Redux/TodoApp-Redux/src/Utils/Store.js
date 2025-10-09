import {configureStore} from '@reduxjs/toolkit'
import TodoSliceReducer from './TodoSlice'

const Store = configureStore({
    reducer: TodoSliceReducer
})

export default Store