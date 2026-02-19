import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchGroupsAPI } from "./groupAPI";

export const fetchGroups = createAsyncThunk(
  "groups/fetch",
  async () => {
    const res = await fetchGroupsAPI();
    return res.data;
  }
);

const groupSlice = createSlice({
  name: "groups",
  initialState: {
    list: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchGroups.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export default groupSlice.reducer;
