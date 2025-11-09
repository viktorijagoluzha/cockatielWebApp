import axios from 'axios'
import { API_ENDPOINTS } from '../../utils/constants'

export const cocktailAPI = axios.create({
  baseURL: API_ENDPOINTS.COCKTAIL_DB,
  timeout: 10000,
})

export const orderAPI = axios.create({
  baseURL: API_ENDPOINTS.ORDERS,
  timeout: 10000,
})

export const userAPI = axios.create({
  baseURL: API_ENDPOINTS.USER_API,
  timeout: 10000,
})

userAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

const handleError = (error) => {
  if (error.response) {
    console.error('Response error:', error.response.data)
  } else if (error.request) {
    console.error('Request error:', error.request)
  } else {
    console.error('Error:', error.message)
  }
  return Promise.reject(error)
}

cocktailAPI.interceptors.response.use((response) => response, handleError)
orderAPI.interceptors.response.use((response) => response, handleError)
userAPI.interceptors.response.use((response) => response, handleError)
