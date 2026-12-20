const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      headers,
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Can't reach the server. Is the backend running?");
  }

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong.');
    error.status = response.status;
    throw error;
  }
  return data;
}

export const getProducts = () => request('/products');
export const getReviews = () => request('/reviews');
export const createReview = (body) =>
  request('/reviews', { method: 'POST', body });
export const createOrder = (body, token) =>
  request('/orders', { method: 'POST', body, token });
export const login = (body) => request('/auth/login', { method: 'POST', body });
export const signup = (body) =>
  request('/auth/signup', { method: 'POST', body });
export const logout = (token) =>
  request('/auth/logout', { method: 'POST', token });

export const getProfile = (token) => request('/auth/me', { token });
export const updateProfile = (body, token) =>
  request('/auth/me', { method: 'PATCH', body, token });
export const changePassword = (body, token) =>
  request('/auth/password', { method: 'POST', body, token });

export const getMyOrders = (token) => request('/orders/mine', { token });
export const getAllOrders = (token) => request('/orders', { token });

export const createProduct = (body, token) =>
  request('/products', { method: 'POST', body, token });
export const updateProduct = (id, body, token) =>
  request(`/products/${id}`, { method: 'PUT', body, token });
export const deleteProduct = (id, token) =>
  request(`/products/${id}`, { method: 'DELETE', token });
