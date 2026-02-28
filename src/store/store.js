import { configureStore } from "@reduxjs/toolkit";
import apiResponseReducer from "./apiResponseSlice";

export const store = configureStore({
    reducer: { apiResponse: apiResponseReducer }
});