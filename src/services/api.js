import axios from "axios";

const api = axios.create({
  baseURL: "https://college0-explorer-react-backend.onrender.com",
});

export const getColleges = async () => {
  const response = await api.get("/colleges");
  return response.data;
};

export const getCollegeById = async (id) => {
  const response = await api.get(`/colleges/${id}`);
  return response.data;
};

export default api;