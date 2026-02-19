import API from "../../api";

export const loginAPI = (data) =>
  API.post("/auth/login", data);
