import { userAPI } from './axios.config'

export const userApi = {
  register: async (userData) => {
    const response = await userAPI.post('/auth/register', userData)
    return response.data
  },

  login: async (credentials) => {
    const response = await userAPI.post('/auth/login', credentials)
    return response.data
  },

  getProfile: async () => {
    const response = await userAPI.get('/user/profile')
    return response.data
  },

  updateProfile: async (userData) => {
    const response = await userAPI.put('/user/profile', userData)
    return response.data
  },

  addOrder: async (order) => {
    const response = await userAPI.post('/user/orders', order)
    return response.data
  },

  getOrders: async () => {
    const response = await userAPI.get('/user/orders')
    return response.data
  },
}
