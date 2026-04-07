import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const movies = ["Interstellar", "Inception", "Parasite"];

  return (
    <div>
      <h1>영화 정보 사이트</h1>

      <h2>좋아요 수: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        좋아요 +
      </button>

      <h2>영화 리스트</h2>
      <ul>
        {movies.map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;