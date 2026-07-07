import axios from "axios";

const apiHost =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV
    ? "http://localhost:5000"
    : "https://app.famunitehealthcare.com");

const api = axios.create({
  baseURL: `${apiHost}/api/v1/accounts`,
});

export default api;
