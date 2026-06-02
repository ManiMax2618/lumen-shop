import axios from "axios";

const api = axios.create({ baseURL: "https://fakestoreapi.com" });

export const fetchProducts = () => api.get("/products").then((r) => r.data);
export const fetchCategories = () => api.get("/products/categories").then((r) => r.data);
