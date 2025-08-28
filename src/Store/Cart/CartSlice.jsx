import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addToCart: [],
};

const addToCartSlice = createSlice({
  name: "addToCart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
        state.addToCart.push(action.payload)
    },
    removeCart: (state, action)=>{
        state.addToCart = state.addToCart.filter(
        (e, i) => e.id != action.payload.id
      );
    }
  },
});

const {actions, reducer} = addToCartSlice;

export default reducer;

export const {addToCart, removeCart} = actions;

