// App.jsx
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList.jsx";
import { MovieDetails } from "./components/MovieDetails.jsx";
import "./App.css";

function App() {
  return (
    <>
      <Routes>
        {/* Page d'accueil : liste + filtre + ajout */}
        <Route path="/" element={<MovieList />} />

        {/* Page de description + trailer */}
        <Route path="/movies/:id" element={<MovieDetails />} />
      </Routes>
    </>
  );
}

export default App;
