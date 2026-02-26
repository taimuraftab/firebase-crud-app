import { createSlice } from "@reduxjs/toolkit";

const modalSlice = createSlice({
  name: "modal",
  initialState: {
    modalStatus: false,
    selectedBtn: "",
  },
  reducers: {
    setModal: (state, action) => {
      state.modalStatus = action.payload.status;
      state.selectedBtn = action.payload.type;
    },
  },
});

export const { setModal } = modalSlice.actions;
export default modalSlice.reducer;
