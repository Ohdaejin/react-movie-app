function MovieList() {
  const movies = ["Interstellar", "Inception", "Parasite"];

  return (
    <div>
      <h2>영화 리스트</h2>
      <ul>
        {movies.map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div>
  );
}

export default MovieList;