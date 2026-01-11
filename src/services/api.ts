import axios from "axios";

const api = axios.create({
  baseURL: '/api',
});

const Api = {
  getDetail: () => api.get("/poll/detail"),
};

export default Api;
