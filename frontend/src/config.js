// Base URL of the backend API. Set REACT_APP_API_URL at build time
// (e.g. on Vercel) to the Railway backend URL, with no trailing slash.
export const API_URL = (process.env.REACT_APP_API_URL || "http://localhost:4000").replace(/\/+$/, "");
