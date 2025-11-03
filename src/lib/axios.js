import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8386",
});

export default api;