import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  allProducts: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProductData.pending, (state, action) => {
      state.allProducts = [];
      state.isLoading = true;
      state.isError = false;
      state.isSuccess = false;
    });
    builder.addCase(fetchProductData.fulfilled, (state, action) => {
      state.allProducts = action.payload;
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = true;
    });
    builder.addCase(fetchProductData.rejected, (state, action) => {
      state.allProducts = [];
      state.isLoading = false;
      state.isError = true;
      state.isSuccess = false;
    });
  },
});

export const fetchProductData = createAsyncThunk("products/fetch", async () => {
  try {
    const response = await axios.get("https://fakestoreapi.com/products/");
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
});

const { actions, reducer } = productSlice;
export default reducer;
