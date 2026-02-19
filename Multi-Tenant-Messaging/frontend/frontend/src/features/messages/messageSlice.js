import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMessagesAPI } from "./messageAPI";

export const fetchMessages = createAsyncThunk(
  "messages/fetch",
  async (groupId) => {
    const res = await fetchMessagesAPI(groupId);
    return res.data;
  }
);

const messageSlice = createSlice({
  name: "messages",
  initialState: {
    list: [],
  },
  reducers: {
    addMessage: (state, action) => {
      state.list.push(action.payload);
    },
    clearMessages: (state) => {
      state.list = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMessages.fulfilled, (state, action) => {
      state.list = action.payload.reverse();
    });
  },
});

export const { addMessage, clearMessages } = messageSlice.actions;
export default messageSlice.reducer;
