import axios from 'axios';

export const api = axios.create({ baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`, timeout: 20000 });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gather-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401 && localStorage.getItem('gather-token')) {
    localStorage.removeItem('gather-token');
    window.dispatchEvent(new Event('gather:logout'));
  }
  return Promise.reject(error);
});
export const errorMessage = (error) => error.response?.data?.message || (error.code === 'ECONNABORTED' ? 'The request took too long. Please try again.' : 'Could not reach the server. Check your connection and try again.');
