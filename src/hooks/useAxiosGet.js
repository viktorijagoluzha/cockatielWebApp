import { useEffect, useState } from 'react'
import axios from 'axios'

export const useAxiosGet = (url) => {
  const [request, setRequest] = useState({
    loading: false,
    data: null,
    error: false,
  })

  useEffect(() => {
    if (!url) return

    setRequest({
      loading: true,
      data: null,
      error: false,
    })

    axios
      .get(url)
      .then((response) => {
        setRequest({
          loading: false,
          data: response.data,
          error: false,
        })
      })
      .catch((error) => {
        setRequest({
          loading: false,
          data: null,
          error: true,
        })
        console.error('Axios GET error:', error)
      })
  }, [url])

  return request
}
