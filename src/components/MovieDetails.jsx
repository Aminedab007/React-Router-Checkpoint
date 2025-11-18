// src/components/MovieDetails.jsx
import { useLocation, useNavigate } from "react-router-dom";

export function MovieDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const movie = state?.movie;

  // 🔴 Si on arrive ici sans film (reload, URL tapée à la main, etc.)
  if (!movie) {
    return (
      <div className="container py-4">
        <h2 className="mb-3">Film introuvable 😢</h2>
        <button className="btn btn-secondary" onClick={() => navigate("/")}>
          ⬅ Retour à la page d'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Bouton Back en haut */}
      <button
        className="btn btn-outline-secondary mb-3"
        onClick={() => navigate("/")}
      >
        ⬅ Back to Home
      </button>

      <div className="row g-4">
        {/* Affiche */}
        <div className="col-md-4">
          <img
            src={movie.poster}
            alt={movie.title}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        {/* Infos film */}
        <div className="col-md-8">
          {/* Titre + tags */}
          <h2 className="mb-2">{movie.title}</h2>

          <div className="mb-3 d-flex flex-wrap gap-2">
            {movie.year && (
              <span className="badge text-bg-dark">📅 {movie.year}</span>
            )}
            {movie.genre && (
              <span className="badge text-bg-primary">
                🎭 {Array.isArray(movie.genre) ? movie.genre.join(", ") : movie.genre}
              </span>
            )}
            <span className="badge text-bg-warning text-dark">
              ⭐ {movie.rating} / 10
            </span>
          </div>

          {movie.director && (
            <p className="mb-1">
              <strong>Réalisateur :</strong> {movie.director}
            </p>
          )}

          {movie.cast && (
            <p className="mb-3">
              <strong>Cast :</strong>{" "}
              {Array.isArray(movie.cast) ? movie.cast.join(", ") : movie.cast}
            </p>
          )}

          {/* Synopsis */}
          <h4 className="mt-3 mb-2">📝 Synopsis</h4>
          <p className="mb-4">{movie.description}</p>

          {/* Trailer */}
          <h4 className="mb-3">🎬 Trailer</h4>

          {movie.trailerUrl ? (
            <div className="ratio ratio-16x9 mb-3">
              <iframe
                src={movie.trailerUrl}
                title={movie.title + " trailer"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ) : (
            <p className="text-muted">
              Aucun trailer disponible pour ce film.
            </p>
          )}

          {/* Bouton Back en bas */}
          <button
            className="btn btn-secondary mt-2"
            onClick={() => navigate("/")}
          >
            ⬅ Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
