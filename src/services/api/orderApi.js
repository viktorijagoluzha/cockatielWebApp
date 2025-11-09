import { orderAPI } from './axios.config'

export const orderApi = {
  getAll: async () => {
    const response = await orderAPI.get('/ordered')
    return response.data
  },

  getById: async (id) => {
    const response = await orderAPI.get(`/ordered/${id}`)
    return response.data
  },

  create: async (order) => {
    const response = await orderAPI.post('/ordered', order)
    return response.data
  },

  update: async (id, order) => {
    const response = await orderAPI.put(`/ordered/${id}`, order)
    return response.data
  },

  delete: async (id) => {
    const response = await orderAPI.delete(`/ordered/${id}`)
    return response.data
  },
}
