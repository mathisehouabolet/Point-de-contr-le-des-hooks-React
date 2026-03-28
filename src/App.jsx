import { useMemo, useState } from 'react'
import './App.css'
import AddMovieForm from './components/AddMovieForm'
import Filter from './components/Filter'
import MovieList from './components/MovieList'

const initialMovies = [
  {
    id: 1,
    title: 'Interstellar',
    description:
      'Une odyssee spatiale ou une equipe de pilotes tente de sauver l humanite.',
    posterUrl:
      'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
  },
  {
    id: 2,
    title: 'Inception',
    description:
      'Un specialiste de l extraction d idees plonge dans les reves imbriques.',
    posterUrl:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
  },
  {
    id: 3,
    title: 'La La Land',
    description:
      'Une romance musicale entre une actrice et un musicien a Los Angeles.',
    posterUrl:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    rating: 4.1,
  },
  {
    id: 4,
    title: 'Parasite',
    description:
      'Une famille modeste s infiltre dans la vie d un foyer aise.',
    posterUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
  },
  {
    id: 5,
    title: 'Mad Max Fury Road',
    description:
      'Une course effrenee dans un desert post apocalyptique.',
    posterUrl:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80',
    rating: 4.2,
  },
]

function App() {
  const [movies, setMovies] = useState(initialMovies)
  const [filterTitle, setFilterTitle] = useState('')
  const [filterRating, setFilterRating] = useState(0)

  const filteredMovies = useMemo(() => {
    const normalizedTitle = filterTitle.trim().toLowerCase()
    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(normalizedTitle)
      const matchesRating = movie.rating >= filterRating
      return matchesTitle && matchesRating
    })
  }, [movies, filterTitle, filterRating])

  const handleAddMovie = (movie) => {
    setMovies((prev) => [movie, ...prev])
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <p className="eyebrow">CINEMA COLLECTION</p>
          <h1>Bibliotheque de films</h1>
          <p className="subtitle">
            Explorez les fiches, filtrez par titre et note, puis ajoutez vos
            coups de coeur.
          </p>
        </div>
        <div className="stats">
          <div className="stat-card">
            <span className="stat-label">Total</span>
            <span className="stat-value">{movies.length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Affiches</span>
            <span className="stat-value">{filteredMovies.length}</span>
          </div>
        </div>
      </header>

      <section className="controls">
        <Filter
          title={filterTitle}
          rating={filterRating}
          onTitleChange={setFilterTitle}
          onRatingChange={setFilterRating}
        />
        <AddMovieForm onAddMovie={handleAddMovie} />
      </section>

      <MovieList movies={filteredMovies} />
    </div>
  )
}

export default App
