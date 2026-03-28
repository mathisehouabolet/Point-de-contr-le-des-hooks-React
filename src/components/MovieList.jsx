import MovieCard from './MovieCard'

function MovieList({ movies }) {
  if (!movies.length) {
    return <p className="empty">Aucun film ne correspond aux filtres.</p>
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default MovieList
