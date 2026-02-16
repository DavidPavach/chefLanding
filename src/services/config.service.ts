import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// Axios instance for requests
export const axiosInstance = axios.create({
    baseURL: BASE_URL,
});