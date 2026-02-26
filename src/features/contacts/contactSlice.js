import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { db } from "../../config/config";
import {
  doc,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
} from "firebase/firestore";
import { toast } from "react-toastify";

const toast_ids = {
  ADD: "add-contact",
  DELETE: "del-contact",
  UPDATE: "update-contact",
};

export const fetchContacts = createAsyncThunk("fetchContacts", async () => {
  const contactsRef = collection(db, "contacts");
  const q = query(contactsRef, orderBy("created_at", "desc"));
  const querySnapshot = await getDocs(q);
  const contacts = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    name: doc.data().name,
    email: doc.data().email,
    created_at: doc.data().created_at,
  }));

  return contacts;
});

export const sendToServer = createAsyncThunk(
  "sendToServer",
  async (payload, { rejectWithValue }) => {
    const creation_time = new Date().getTime();
    const singleContact = {
      name: payload.name,
      email: payload.email,
      created_at: creation_time,
    };

    try {
      const docRef = await addDoc(collection(db, "contacts"), singleContact);
      return {
        id: docRef.id,
        name: payload.name,
        email: payload.email,
        created_at: creation_time,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const delContact = createAsyncThunk(
  "delContact",
  async (payload, { rejectWithValue }) => {
    try {
      await deleteDoc(doc(db, "contacts", payload));
      return payload;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const updateContact = createAsyncThunk(
  "updateContact",
  async (payload, { rejectWithValue }) => {
    const updatedContact = {
      name: payload.name,
      email: payload.email,
    };
    try {
      const contactUpdateRef = doc(db, "contacts", payload.id);
      await updateDoc(contactUpdateRef, updatedContact);
      return payload;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const contactSlice = createSlice({
  name: "contact",
  initialState: {
    contacts: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchContacts.fulfilled, (state, action) => {
      state.contacts = action.payload;
    });

    builder
      .addCase(sendToServer.pending, (state) => {
        state.loading = true;
      })
      .addCase(sendToServer.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          toast.success("Contact Added!", toast_ids.ADD);
          state.contacts.unshift(action.payload);
        }
      })
      .addCase(sendToServer.rejected, (state, action) => {
        state.loading = false;
        toast.error(action.payload || "Something went wrong!", toast_ids.ADD);
      });

    builder
      .addCase(delContact.pending, (state) => {
        state.loading = true;
      })
      .addCase(delContact.fulfilled, (state, action) => {
        state.loading = false;
        state.contacts = state.contacts.filter(
          (item) => item.id !== action.payload,
        );
        toast.success("Contact Deleted!", toast_ids.DELETE);
      })
      .addCase(delContact.rejected, (state, action) => {
        state.loading = false;
        toast.error(action.payload || "Something went wrong", toast_ids.DELETE);
      });

    builder
      .addCase(updateContact.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        state.loading = false;
        const getItem = state.contacts.find(
          (item) => item.id === action.payload.id,
        );
        if (getItem) {
          getItem.name = action.payload.name;
          getItem.email = action.payload.email;
        }
        toast.success("Contact Updated!", toast_ids.UPDATE);
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.loading = false;
        toast.error(action.payload || "Something went wrong", toast_ids.UPDATE);
      });
  },
});

export default contactSlice.reducer;
