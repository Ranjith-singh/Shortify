import axios from "axios";
import { HttpStatusCode } from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL, // your backend
});

// Add interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error?.response?.status === HttpStatusCode.Unauthorized || 
            error?.response?.status === HttpStatusCode.Forbidden) {
        // Token expired or invalid
        localStorage.removeItem("AccessToken");
        const navigate = useNavigate();
        navigate("login");
        toast.error("Session Expired!");
        }
        return Promise.reject(error);
    }
);

export default api;
