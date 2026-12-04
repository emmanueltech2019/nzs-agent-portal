import axios from 'axios';
// Agent-only client. The existing shared axios instance is deliberately untouched.
const configured = process.env.NEXT_PUBLIC_BASE_URL?.trim().replace(/\/+$/, '');
const baseURL = configured ? (/\/api$/i.test(configured) ? configured : `${configured}/api`) : '/api';
const agentAxios = axios.create({ baseURL, timeout: 15000 });
agentAxios.interceptors.request.use(config => {
  if (typeof window !== 'undefined' && !['/agents/login','/agents/register'].includes(config.url ?? '')) {
    const token = localStorage.getItem('token');
    if (token) config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});
export function agentError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (typeof error.response?.data?.message === 'string') return error.response.data.message;
    if (error.response?.status === 401 || error.response?.status === 403) return 'Access denied. Sign in again or contact HQ.';
    if (error.code === 'ECONNABORTED') return 'The request timed out. Please retry.';
  }
  return 'Unable to complete the request. Check your connection and retry.';
}
export default agentAxios;
