
// src/api/client.ts (ví dụ)
import axios from 'axios';

const client = axios.create({ baseURL: '/api' });

export function setAuthToken(token: string | null) {
    if (token) client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    else delete client.defaults.headers.common['Authorization'];
}

// ⛔️ Chỉ gợi ý: nếu bạn đang có interceptor 401, chỉnh như sau
client.interceptors.response.use(
    (res) => res,
    (error) => {
        const status = error?.response?.status;
        const url: string = error?.config?.url || '';
        const onLogin = window.location.pathname.startsWith('/login');
        const isAuthApi = url.includes('/auth/login') || url.includes('/auth/register');

        // Đừng redirect 401 khi đang login hoặc gọi auth api
        if (status === 401 && !onLogin && !isAuthApi) {
            const returnUrl = encodeURIComponent(window.location.pathname + window.location.search);
            window.location.href = `/login?returnUrl=${returnUrl}`;
        }
        return Promise.reject(error);
    }
);

export default client;
