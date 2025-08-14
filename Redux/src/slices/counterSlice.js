import {createSlice} from '@reduxjs/toolkit'

const initialState  = { // this is a object
  count: 0
}

const counterSlice = createSlice({
 name: 'counter',
 initialState ,
 reducers: {
  increment: state => {state.count = state.count +1}, // internalyy it will form or made like /counter/increment
  decrement: state => {state.count = state.count -1}
 }
})

export const {increment,decrement} = counterSlice.actions

export default counterSlice.reducer;

