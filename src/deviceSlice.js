import React from 'react'
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  light:false,
  ac:false,
  fan:false
}
const devicesSlice = createSlice({
  name:"devices",
  initialState,
  reducers:{
    toggleLight: (state) =>{
        state.light = !state.light;
    },
    toggleAc: (state) =>{
        state.ac = !state.ac;
    },
    toggleFan: (state) =>{
        state.fan = !state.fan
    },
  },
})

export const {toggleLight, toggleAc, toggleFan} = devicesSlice.actions;
export default devicesSlice.reducer;