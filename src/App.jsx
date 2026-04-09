import { useEffect, useMemo, useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";

const API_URL = "http://localhost:3000/movies";

function App() {
  const [movies, setMovies] = useState([]);
  const [filterGenre, setFilterGenre] = useState("Visi");
  const [sortBy, setSortBy] = useState("none");

  const fetchMovies = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Nepavyko gauti filmų");
      }
      const data = await response.json();
      setMovies(data);
    } catch (error) {
      console.error("Klaida gaunant filmus:", error);
    }
  };

  const addMovie = async (newMovie) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newMovie),
      });

      if (!response.ok) {
        throw new Error("Nepavyko pridėti filmo");
      }

      const addedMovie = await response.json();
      setMovies((prevMovies) => [...prevMovies, addedMovie]);
    } catch (error) {
      console.error("Klaida pridedant filmą:", error);
    }
  };

  const deleteMovie = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Nepavyko ištrinti filmo");
      }

      setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
    } catch (error) {
      console.error("Klaida trinant filmą:", error);
    }
  };

  const toggleWatched = async (id, currentWatched) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          watched: !currentWatched,
        }),
      });

      if (!response.ok) {
        throw new Error("Nepavyko pakeisti peržiūros būsenos");
      }

      const updatedMovie = await response.json();

      setMovies((prevMovies) =>
        prevMovies.map((movie) =>
          movie.id === id ? { ...movie, watched: updatedMovie.watched } : movie
        )
      );
    } catch (error) {
      console.error("Klaida keičiant watched:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const genres = useMemo(() => {
    const uniqueGenres = [...new Set(movies.map((movie) => movie.genre))];
    return ["Visi", ...uniqueGenres];
  }, [movies]);

  const filteredAndSortedMovies = useMemo(() => {
    let result = [...movies];

    if (filterGenre !== "Visi") {
      result = result.filter((movie) => movie.genre === filterGenre);
    }

    if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "year") {
      result.sort((a, b) => a.year - b.year);
    }

    return result;
  }, [movies, filterGenre, sortBy]);

  return (
    <div className="container">
      <h1>🎬 Filmų kolekcija</h1>

      <MovieForm onAdd={addMovie} />

      <div className="controls">
        <div>
          <label htmlFor="genreFilter">Filtruoti pagal žanrą: </label>
          <select
            id="genreFilter"
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
          >
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sortBy">Rūšiuoti pagal: </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="none">Nerūšiuoti</option>
            <option value="title">Pavadinimą</option>
            <option value="year">Metus</option>
          </select>
        </div>
      </div>

      <MovieList
        movies={filteredAndSortedMovies}
        onDelete={deleteMovie}
        onToggleWatched={toggleWatched}
      />
    </div>
  );
}

export default App;
