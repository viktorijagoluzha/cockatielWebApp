import { useState, useEffect } from 'react'
import { cocktailApi } from '../services/api/cocktailApi'

export const useCocktails = (searchTerm = 'a') => {
  const [cocktails, setCocktails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCocktails = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await cocktailApi.searchByName(searchTerm)
        setCocktails(data.drinks || [])
      } catch (err) {
        setError(err.message)
        setCocktails([])
      } finally {
        setLoading(false)
      }
    }

    if (searchTerm) {
      fetchCocktails()
    }
  }, [searchTerm])

  const refetch = async (newSearchTerm) => {
    try {
      setLoading(true)
      setError(null)
      const data = await cocktailApi.searchByName(newSearchTerm || searchTerm)
      setCocktails(data.drinks || [])
    } catch (err) {
      setError(err.message)
      setCocktails([])
    } finally {
      setLoading(false)
    }
  }

  return { cocktails, loading, error, refetch }
}
