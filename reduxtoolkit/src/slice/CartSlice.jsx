import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  products: 0,
};
let CartSlice = createSlice({
  name: "cartSlice",
  initialState,
  reducers: {
    addToCart: (state) => {
      state.products = state.products + 1;
    },
  },
});

export let { addToCart } = CartSlice.actions;
export default CartSlice.reducer;
