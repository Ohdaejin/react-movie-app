function App() {
  const movies = ["Interstellar", "Inception", "Parasite"];

  return (
    <div>
      <h1>영화 정보 사이트</h1>
      <p>React 첫 화면입니다.</p>

      <h2>내가 좋아하는 영화</h2>
      <ul>
        {movies.map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;