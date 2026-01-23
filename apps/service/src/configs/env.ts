const ENV = {
  APP_NAME: import.meta.env.VITE_APP_NAME,
  APP_URL: import.meta.env.VITE_APP_URL,
  ENV: import.meta.env.VITE_ENV,
  API_URL: import.meta.env.VITE_API_URL,
  CLIENT_ID: import.meta.env.VITE_CLIENT_ID,
  REDIRECT_URI: import.meta.env.VITE_REDIRECT_URI,
  GA_ID: import.meta.env.VITE_GA_ID,
} as const;

export { ENV };
