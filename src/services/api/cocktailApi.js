import { cocktailAPI } from './axios.config'

export const cocktailApi = {
  searchByName: async (name) => {
    const response = await cocktailAPI.get(`/search.php?s=${name}`)
    return response.data
  },

  getRandom: async () => {
    const response = await cocktailAPI.get('/random.php')
    return response.data
  },

  getById: async (id) => {
    const response = await cocktailAPI.get(`/lookup.php?i=${id}`)
    return response.data
  },

  filterByIngredient: async (ingredient) => {
    const response = await cocktailAPI.get(`/filter.php?i=${ingredient}`)
    return response.data
  },

  filterByCategory: async (category) => {
    const response = await cocktailAPI.get(`/filter.php?c=${category}`)
    return response.data
  },

  filterByAlcoholic: async (alcoholic) => {
    const response = await cocktailAPI.get(`/filter.php?a=${alcoholic}`)
    return response.data
  },

  getCategories: async () => {
    const response = await cocktailAPI.get('/list.php?c=list')
    return response.data
  },

  getIngredients: async () => {
    const response = await cocktailAPI.get('/list.php?i=list')
    return response.data
  },
}
