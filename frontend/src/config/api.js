export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  POST_PRODUCTS: () => API_BASE_URL + "/api/products",
  GET_PRODUCTS: () => API_BASE_URL + "/api/products",
  GET_ORDERS_FARMER: () => API_BASE_URL + "/api/orders/farmer",
  POST_ORDERS: () => API_BASE_URL + "/api/orders"
};
