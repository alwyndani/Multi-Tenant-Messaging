import API from "../../api";

export const fetchGroupsAPI = () =>
  API.get("/groups");

export const createGroupAPI = (data) =>
  API.post("/groups", data);
