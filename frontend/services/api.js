import axios from "axios";

// Update this IP to your machine's local IP when running on a physical device
const BASE_URL = "http://192.168.1.8:3000/api";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const getAllFoods = () => api.get("/foods");
export const getFoodById = (id) => api.get(`/foods/${id}`);
export const addFood = (data) => api.post("/foods", data);
