// services/api.js
import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // Your backend URL
})

// Function to set the auth token for all subsequent requests
// export const setAuthToken = (token) => {
//   if (token) {
//     api.defaults.headers.common["x-auth-token"] = token
//   } else {
//     delete api.defaults.headers.common["x-auth-token"]
//   }
// }

api.interceptors.request.use(
  async (config) => {
    const json = localStorage.getItem("authToken")
    if (json) {
      config.headers.Authorization = `Bearer ${json}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default api
