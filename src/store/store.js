import { configureStore } from "@reduxjs/toolkit";
import contactReducer from "../features/contacts/contactSlice";
import modalReducer from "../features/modal/modalSlice";
import singleItemRed from "../features/singleItem/singleItemSlice";
import headerInp from "../features/headerInput/headerInpSlice";

export const store = configureStore({
  reducer: {
    contact: contactReducer,
    modalState: modalReducer,
    singleItem: singleItemRed,
    headerInp: headerInp,
  },
});
