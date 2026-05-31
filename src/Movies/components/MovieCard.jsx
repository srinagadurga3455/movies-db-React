import React from 'react'
import { FALLBACK_POSTER, TMDB_IMAGE_BASE_URL } from '../assets/movieAssets.js'

const MovieCard = ({ movie }) => {
  const { title, poster_path, release_date, vote_average, overview } = movie

  return (
    <article className='movie-card'>
      <img
        className='movie-poster'
        src={poster_path ? `${TMDB_IMAGE_BASE_URL}${poster_path}` : FALLBACK_POSTER}
        alt={title ? `${title} poster` : 'Movie poster'}
      />

      <div className='movie-info'>
        <h3 className='movie-title'>{title || 'Untitled Movie'}</h3>

        <div className='movie-meta'>
          <span>{release_date ? release_date.slice(0, 4) : 'N/A'}</span>
          <span>⭐ {vote_average ? vote_average.toFixed(1) : '0.0'}</span>
        </div>

        <p className='movie-overview'>
          {overview || 'No description is available for this movie.'}
        </p>
      </div>
    </article>
  )
}

export default MovieCard