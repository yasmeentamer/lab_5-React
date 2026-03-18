import { useState } from "react";
import "./App.css";

function App() {
  // state variables
  const [movieList, setMovieList] = useState([]);
  const [movieTitle, setMovieTitle] = useState("");
  const [movieReview, setMovieReview] = useState("");
  const [movieRating, setMovieRating] = useState(0);

  // add new movie
  function addMovie() {
    if (movieTitle.trim() === "") return;
    const newMovie = {
      id: Date.now(),
      title: movieTitle,
      review: movieReview,
      rating: movieRating,
    };
    setMovieList([...movieList, newMovie]);
    // reset inputs
    setMovieTitle("");
    setMovieReview("");
    setMovieRating(0);
  }

  // remove movie
  function removeMovie(id) {
    const updatedList = movieList.filter((movie) => movie.id !== id);
    setMovieList(updatedList);
  }

  return (
    <div className="app">
      <h1>🎬 Movie Watchlist</h1>

      {/* inputs */}
      <input
        type="text"
        placeholder="Enter movie title"
        value={movieTitle}
        onChange={(e) => setMovieTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Write a review"
        value={movieReview}
        onChange={(e) => setMovieReview(e.target.value)}
      />

      {/* rating stars */}
      <div className="stars-row">
        <p>Rating:</p>
        {[1, 2, 3, 4, 5].map((num) => (
          <span key={num} onClick={() => setMovieRating(num)}>
            {num <= movieRating ? "⭐" : "☆"}
          </span>
        ))}
      </div>

      <button onClick={addMovie}>Add Movie</button>

      {/* display movies */}
      {movieList.map((movie) => (
        <div key={movie.id} className="card">
          <h3>{movie.title}</h3>
          <p>{"⭐".repeat(movie.rating)}</p>
          <p>{movie.review}</p>
          <button onClick={() => removeMovie(movie.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;