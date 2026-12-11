export const env = {
  APP_NAME: import.meta.env.VITE_APP_NAME ?? 'Boilerplate App',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api',
  APP_ENV: import.meta.env.VITE_APP_ENV ?? import.meta.env.MODE,
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
} as const
