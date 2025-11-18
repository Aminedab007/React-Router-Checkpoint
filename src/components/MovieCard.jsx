// MovieCard.jsx
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Card className="movie-card shadow-sm h-100">
      <div className="movie-img-container">
        <Card.Img variant="top" src={movie.poster} className="movie-img" />
      </div>

      <Card.Body className="text-center d-flex flex-column">
        <Card.Title className="movie-title">{movie.title}</Card.Title>

        <span className="movie-rating mb-2">⭐ {movie.rating}</span>

        <Card.Text className="movie-description flex-grow-1">
          {movie.description}
        </Card.Text>

        {/* 🔗 Ici on va vers /movies/:id + on passe le film dans state */}
        <Button
          as={Link}
          to={`/movies/${movie.id}`}
          state={{ movie }}
          variant="outline-primary"
          size="sm"
          className="mt-2"
        >
          Voir plus
        </Button>
      </Card.Body>
    </Card>
  );
}
