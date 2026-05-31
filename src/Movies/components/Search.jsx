import React from 'react'
import { SEARCH_ICON_URL } from '../assets/movieAssets.js'

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <form className='search' role='search' onSubmit={(event) => event.preventDefault()}>
      <div>
        <img src={SEARCH_ICON_URL} alt='search icon' className='search-icon' />
        <input
          type='text'
          placeholder='Search for movies...'
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className='search-input'
          aria-label='Search for movies'
        />
      </div>
    </form>
  )
}

export default Search