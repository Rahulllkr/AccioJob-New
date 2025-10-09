import { configureStore } from "@reduxjs/toolkit";
import RecipeSliceReducer from './RecipeSlice'

const Store = configureStore({
    reducer:{
        recipe:RecipeSliceReducer,
    }
})

export default Store