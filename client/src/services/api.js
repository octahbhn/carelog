import axios from 'axios';

// Instance Axios terpusat untuk berkomunikasi dengan backend CareLog.
// withCredentials: true wajib agar browser mengirim & menyimpan HTTP-only cookie (accessToken & refreshToken).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Satu promise bersama agar beberapa request 401 bersamaan hanya memicu SATU kali /auth/refresh
let refreshingPromise = null;

// Endpoint autentikasi yang dikecualikan dari auto-refresh 401 untuk mencegah loop tanpa akhir.
// Catatan: /auth/me tidak dikecualikan agar refresh browser tetap memulihkan sesi jika refreshToken masih berlaku.
const AUTH_REFRESH_EXCLUDED = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/logout',
];

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url || '';

    const isExcluded = AUTH_REFRESH_EXCLUDED.some((path) => requestUrl.includes(path));

    // Jika mendapat 401 pada rute non-pengecualian dan belum pernah di-retry, coba refresh sekali
    if (status === 401 && originalRequest && !originalRequest._retry && !isExcluded) {
      originalRequest._retry = true;

      try {
        if (!refreshingPromise) {
          refreshingPromise = api.post('/auth/refresh').finally(() => {
            refreshingPromise = null;
          });
        }
        await refreshingPromise;
        return api(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
