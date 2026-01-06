import { configureStore } from "@reduxjs/toolkit";
import myReducer from './deviceSlice'
export const store = configureStore({
    reducer:{
        devices:myReducer
    }
})