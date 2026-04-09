import { useState } from "react";

function MovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !year || !genre.trim()) {
      alert("Užpildykite visus laukus");
      return;
    }

    const newMovie = {
      title: title.trim(),
      year: Number(year),
      genre: genre.trim(),
      watched: false,
    };

    onAdd(newMovie);

    setTitle("");
    setYear("");
    setGenre("");
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Pridėti naują filmą</h2>

      <input
        type="text"
        placeholder="Filmo pavadinimas"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Išleidimo metai"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />

      <input
        type="text"
        placeholder="Žanras"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />

      <button type="submit">Pridėti</button>
    </form>
  );
}

export default MovieForm;
