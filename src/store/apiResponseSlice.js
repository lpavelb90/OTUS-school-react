import { createSlice } from "@reduxjs/toolkit"
import { data } from "react-router"

const apiResponseSlice = createSlice({
  name: 'apiResponse',
  initialState: { data: null },
  reducers: {
    setApiResponse: (state, action) => {
      state.data = action.payload
    }
  }
})

export const { setApiResponse } = apiResponseSlice.actions
export default apiResponseSlice.reducer