// Centralized API Base URL for Aspire MediaTech Solutions
// In production (Vercel), requests connect directly to the live Render backend:
// https://aspirebackend-16hn.onrender.com

export const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  'https://aspirebackend-16hn.onrender.com';

export const getApiUrl = (endpoint = '') => {
  if (!endpoint) return API_BASE_URL;
  if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
    return endpoint;
  }
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL.replace(/\/+$/, '')}${cleanEndpoint}`;
};

// The Render server sleeps when idle and takes 10+ seconds to wake.
// Calling this when a page opens means it is ready by the time a form is sent.
export const wakeBackend = () => {
  fetch(getApiUrl('/api/health')).catch(() => {});
};

// Sends a form. `ok` is true only when the server confirmed it saved the entry.
export const submitForm = async (endpoint, payload) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 40000);
  try {
    const response = await fetch(getApiUrl(endpoint), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await response.json();
    return { ok: response.ok && data.success === true, data };
  } catch {
    return { ok: false, data: {} };
  } finally {
    clearTimeout(timer);
  }
};

export default API_BASE_URL;

