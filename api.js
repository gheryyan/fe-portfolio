import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: `${API_URL}/api`,
});

// gallery & photo dari Laravel balik sebagai path relatif (/storage/...),
// ini bikin jadi URL penuh biar langsung bisa dipasang ke <img src>.
export function fullUrl(path) {
  if (!path) return null;
  return path.startsWith('http') ? path : `${API_URL}${path}`;
}

export default api;
