import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
})

// Attach JWT to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("kf_token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// If backend returns 401, clear session and redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("kf_token")
      localStorage.removeItem("kf_user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  }
)

export default api