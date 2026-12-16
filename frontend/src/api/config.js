const configuredApiUrl = import.meta.env.VITE_API_BASE_URL || 'https://medicine-hub-alpha.vercel.app';

export const API_BASE_URL = configuredApiUrl.replace(/\/+$/, '');
