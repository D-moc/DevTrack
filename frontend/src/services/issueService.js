
import api from "./api";

const issueService = {
  async getAll(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(
        ([, value]) =>
          value !== "" &&
          value !== null &&
          value !== undefined
      )
    );

    const response = await api.get("/issues", {
      params: cleanParams,
    });

    return response.data.data;
  },

  async getById(id) {
    const response = await api.get(`/issues/${id}`);
    return response.data.data.issue;
  },

  async create(data) {
    const response = await api.post("/issues", data);
    return response.data.data.issue;
  },

  async update(id, data) {
    const response = await api.patch(`/issues/${id}`, data);
    return response.data.data.issue;
  },

  async remove(id) {
    const response = await api.delete(`/issues/${id}`, {
      data: {},
    });

    return response.data;
  },
};

export default issueService;
