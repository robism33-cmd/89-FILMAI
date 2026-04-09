function MovieList({ movies, onDelete, onToggleWatched }) {
  if (movies.length === 0) {
    return <p className="empty-message">Filmų sąrašas tuščias</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card">
          <h3>{movie.title}</h3>
          <p>
            <strong>Metai:</strong> {movie.year}
          </p>
          <p>
            <strong>Žanras:</strong> {movie.genre}
          </p>
          <p>
            <strong>Būsena:</strong>{" "}
            {movie.watched ? "Peržiūrėtas" : "Neperžiūrėtas"}
          </p>

          <div className="movie-actions">
            <button onClick={() => onToggleWatched(movie.id, movie.watched)}>
              {movie.watched
                ? "Pažymėti kaip neperžiūrėtą"
                : "Pažymėti kaip peržiūrėtą"}
            </button>

            <button className="delete-btn" onClick={() => onDelete(movie.id)}>
              Ištrinti
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
