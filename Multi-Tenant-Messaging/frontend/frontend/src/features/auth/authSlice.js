import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI } from "./authAPI";
import { jwtDecode } from "jwt-decode";

const token = localStorage.getItem("token");

let decoded = null;
if (token) {
  decoded = jwtDecode(token);
}

export const login = createAsyncThunk(
  "auth/login",
  async (data) => {
    const res = await loginAPI(data);
    return res.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: token || null,
    role: decoded?.role || null,
    userId: decoded?.userId || null,
    orgId: decoded?.orgId || null,
    loading: false,
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.role = null;
      state.userId = null;
      state.orgId = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;

        const token = action.payload.token;
        localStorage.setItem("token", token);

        const decoded = jwtDecode(token);

        state.token = token;
        state.role = decoded.role;
        state.userId = decoded.userId;
        state.orgId = decoded.orgId;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
