import { useEffect, useRef, useState } from 'react'
import OpeningLogo from '../components/OpeningLogo.jsx'
import Search from '../components/Search.jsx'
import MovieCard from '../components/MovieCard.jsx'
import { useGetTrendingMovies } from '../api/useGetTrendingMovies.js'
import { useGetMovie } from '../api/useGetMovie.js'
import '../css/MoviesPage.css'

const MoviesPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const cacheRef = useRef(new Map())
  const abortControllerRef = useRef(null)

  const loadMovies = async (query = '') => {
    const normalizedQuery = query.trim()
    const cacheKey = normalizedQuery.toLowerCase()

    if (cacheRef.current.has(cacheKey)) {
      setMovies(cacheRef.current.get(cacheKey))
      setErrorMessage('')
      setIsLoading(false)
      return
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    const abortController = new AbortController()
    abortControllerRef.current = abortController

    setIsLoading(true)
    setErrorMessage('')

    try {
      const nextMovies = normalizedQuery
        ? await useGetMovie(normalizedQuery, abortController.signal)
        : await useGetTrendingMovies(abortController.signal)

      if (nextMovies.length > 0) {
        cacheRef.current.set(cacheKey, nextMovies)
        setMovies(nextMovies)
      } else {
        setMovies([])
        setErrorMessage('No movies found. Try another search term.')
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return
      }

      console.error('Error fetching movies:', error)
      setErrorMessage('Error fetching movies. Please try again later.')
      setMovies([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const normalizedQuery = searchTerm.trim()

    if (normalizedQuery.length > 0 && normalizedQuery.length < 3) {
      setErrorMessage('Type at least 3 characters to search movies.')
      setMovies([])
      setIsLoading(false)
      return undefined
    }

    const delayDebounce = setTimeout(() => {
      loadMovies(normalizedQuery)
    }, 500)

    return () => clearTimeout(delayDebounce)
  }, [searchTerm])

  const sectionTitle = searchTerm.trim() ? 'Search Results' : 'Trending Movies'

  return (
    <main>
      <div className='pattern' />

      <div className='wrapper'>
        <header>
          <OpeningLogo />
          <h1>
            Find <span className='text-gradient'>Movies</span> You Enjoy Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        <section className='all-movies'>
          <h2>{sectionTitle}</h2>
          {errorMessage ? (
            <p className='error-message'>{errorMessage}</p>
          ) : isLoading ? (
            <p className='loading-message'>Loading {sectionTitle.toLowerCase()}...</p>
          ) : (
            <div className='movies-grid'>
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default MoviesPage