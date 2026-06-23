import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://starvnt-backend.onrender.com/api/",
});

export default axiosInstance;