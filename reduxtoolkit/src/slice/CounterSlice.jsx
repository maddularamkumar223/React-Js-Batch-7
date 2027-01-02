import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  count: 0,
};
let CounterSlice = createSlice({
  name: "counterSlice",
  initialState,
  reducers: {
    inc: (state, action) => {
      console.log(action);
      state.count = state.count + action.payload;
    },
    dec: (state, action) => {
      console.log(action);
      state.count = state.count - action.payload;
    },
  },
});

export let { inc,dec } = CounterSlice.actions;
export default CounterSlice.reducer;
