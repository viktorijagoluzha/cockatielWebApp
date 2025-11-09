export const API_ENDPOINTS = {
  COCKTAIL_DB: 'https://www.thecocktaildb.com/api/json/v1/1',
  ORDERS: 'https://605b3c3427f0050017c0698d.mockapi.io',
  USER_API: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
}

export const ROUTES = {
  HOME: '/',
  COCKTAILS: '/cocktails',
  CUSTOM_COCKTAIL: '/custom-cocktail',
  PROFILE: '/profile',
  EDIT_PROFILE: '/edit-profile',
  CART: '/cart',
  PAYMENT: '/payment',
  LOGIN: '/login',
  REGISTER: '/register',
}

export const ALCOHOL_TYPES = [
  'Џин',
  'Водка',
  'Виски',
  'Рум',
  'Текила',
  'Вино',
]

export const COCKTAIL_CATEGORIES = [
  'Обични',
  'Колднен',
  'Коктели',
  'Ordinary Drink',
  'Cocktail',
]

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
}
