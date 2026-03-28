function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <div className="poster">
        <img
          src={movie.posterUrl}
          alt={`Affiche du film ${movie.title}`}
          loading="lazy"
        />
      </div>
      <div className="movie-content">
        <div className="movie-header">
          <h3>{movie.title}</h3>
          <span className="rating">{movie.rating.toFixed(1)} / 5</span>
        </div>
        <p>{movie.description}</p>
      </div>
    </article>
  )
}

export default MovieCard
