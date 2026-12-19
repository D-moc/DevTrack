
import api from "./api";

const authService = {
  async register(data) {
    const response = await api.post("/auth/register", data);
    return response.data.data.user;
  },

  async login(data) {
    const response = await api.post("/auth/login", data);
    return response.data.data.user;
  },

  async logout() {
    await api.post("/auth/logout", {});
  },

  async getMe() {
    const response = await api.get("/auth/me");
    return response.data.data.user;
  },
};

export default authService;
