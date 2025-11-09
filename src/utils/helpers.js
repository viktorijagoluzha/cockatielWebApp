export const calculatePrice = (name) => {
  return name?.length * 50 || 0
}

export const getIngredients = (drink) => {
  const ingredients = []
  for (let i = 1; i <= 15; i++) {
    const ingredient = drink[`strIngredient${i}`]
    if (ingredient) {
      ingredients.push(ingredient)
    }
  }
  return ingredients
}

export const getMeasures = (drink) => {
  const measures = []
  for (let i = 1; i <= 15; i++) {
    const measure = drink[`strMeasure${i}`]
    if (measure) {
      measures.push(measure)
    }
  }
  return measures
}

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('mk-MK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const formatCurrency = (amount) => {
  return `${amount} ден`
}

export const truncateText = (text, maxLength = 50) => {
  if (!text) return ''
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text
}

export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
