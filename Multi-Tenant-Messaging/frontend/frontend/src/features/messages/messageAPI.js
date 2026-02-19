import API from "../../api";

export const fetchMessagesAPI = (groupId) =>
  API.get(`/groups/${groupId}/messages`);
