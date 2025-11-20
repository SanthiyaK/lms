import api from "../api";

export const logout = async () => {
  await api.post("/auth/logout");  // clear cookie in backend
  window.location.href = "/login";
};
