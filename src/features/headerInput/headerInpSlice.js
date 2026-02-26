import { createSlice } from "@reduxjs/toolkit";

const headerInpSlice = createSlice({
  name: "headerInp",
  initialState: {
    inpVal: "",
  },
  reducers: {
    setInp: (state, action) => {
      state.inpVal = action.payload;
    },
  },
});

export const { setInp } = headerInpSlice.actions;
export default headerInpSlice.reducer;
