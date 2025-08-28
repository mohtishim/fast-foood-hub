import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./AuthSlice/AuthSlice";
import singleUserReducer from "./SingleUserSlice/SingleUserSlice";
import productReducer from './ProductSlice/ProductSlice'
import addToCartReducer from './Cart/CartSlice'

import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "root",
  storage,
};

export const store = configureStore({
  reducer: {
    userReducer,
    singleUserReducer,
    productReducer,
    addToCartReducer
  },
});
