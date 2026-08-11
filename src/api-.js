import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Products
export const getProducts = async (limit = 20, skip = 0) => {
  const response = await api.get(`/products?limit=${limit}&skip=${skip}`);
  return response.data;
};

// Single product
export const getProduct = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Search products
export const searchProducts = async (query) => {
  const response = await api.get(
    `/products/search?q=${encodeURIComponent(query)}`
  );
  return response.data;
};

// Categories
export const getCategories = async () => {
  const response = await api.get("/products/categories");
  return response.data;
};

// Products by category
export const getProductsByCategory = async (category) => {
  const response = await api.get(
    `/products/category/${encodeURIComponent(category)}`
  );
  return response.data;
};

// Carts
export const getCarts = async () => {
  const response = await api.get("/carts");
  return response.data;
};

// Single cart
export const getCart = async (id) => {
  const response = await api.get(`/carts/${id}`);
  return response.data;
};

export default api;