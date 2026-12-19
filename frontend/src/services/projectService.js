
import api from "./api";

const projectService = {
  async getAll() {
    const response = await api.get("/projects");
    return response.data.data.projects;
  },

  async getById(id) {
    const response = await api.get(`/projects/${id}`);
    return response.data.data.project;
  },

  async create(data) {
    const response = await api.post("/projects", data);
    return response.data.data.project;
  },

  async update(id, data) {
    const response = await api.patch(`/projects/${id}`, data);
    return response.data.data.project;
  },

  async remove(id) {
    const response = await api.delete(`/projects/${id}`, {
      data: {},
    });

    return response.data;
  },
};

export default projectService;
