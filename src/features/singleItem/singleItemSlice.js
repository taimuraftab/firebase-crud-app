import { createSlice } from "@reduxjs/toolkit";

const singleItemSlice = createSlice({
  name: "singleItem",
  initialState: {
    data: {},
  },
  reducers: {
    getItem: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getItem } = singleItemSlice.actions;
export default singleItemSlice.reducer;
