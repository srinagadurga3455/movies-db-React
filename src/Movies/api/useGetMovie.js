const API_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  },
}

const fetchJson = async (endpoint, signal) => {
  const response = await fetch(endpoint, {
    ...API_OPTIONS,
    signal,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  return response.json()
}

export const useGetMovie = async (query, signal) => {
  const normalizedQuery = query.trim()
  const endpoint = `${API_BASE_URL}/search/movie?query=${encodeURIComponent(normalizedQuery)}`
  const data = await fetchJson(endpoint, signal)
  return data?.results || []
}