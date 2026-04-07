import { useState } from "react";
import MovieList from "./components/MovieList";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>영화 정보 사이트</h1>

      <h2>좋아요 수: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        좋아요 +
      </button>

      <MovieList />
    </div>
  );
}

export default App;