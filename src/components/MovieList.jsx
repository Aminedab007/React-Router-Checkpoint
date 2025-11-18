import { useState } from "react";
import { Filter } from "./Filter";
import MovieCard from "./MovieCard";
import { AddMovie } from "./AddMovie";

  // 🎬 Liste complète des films
 const MOVIES = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: ["Sci-Fi", "Thriller"],
    rating: 8.8,
    duration: 148,
    poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=800",
    description: "Un voleur infiltre les rêves pour implanter une idée.",
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"],
    trailerUrl: "https://www.youtube.com/embed/8hP9D6kZseM",
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: ["Action", "Crime"],
    rating: 9.0,
    duration: 152,
    poster: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?q=80&w=800",
    description: "Batman affronte le Joker qui plonge Gotham dans le chaos.",
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Gary Oldman"],
    trailerUrl: "https://www.youtube.com/embed/_PZpmTj1Q8Q",
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genre: ["Sci-Fi", "Drama"],
    rating: 8.6,
    duration: 169,
    poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800",
    description: "Un équipage voyage à travers un trou de ver pour sauver l’humanité.",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    trailerUrl: "https://www.youtube.com/embed/Lm8p5rlrSkY",
  },
  {
    id: 4,
    title: "Parasite",
    year: 2019,
    genre: ["Thriller", "Drama"],
    rating: 8.6,
    duration: 132,
    poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800",
    description: "Deux familles se croisent dans une comédie noire sociale.",
    director: "Bong Joon-ho",
    cast: ["Song Kang-ho", "Choi Woo-shik", "Park So-dam"],
    trailerUrl: "https://www.youtube.com/embed/PhPROyE0OaM",
  },
  {
    id: 5,
    title: "Whiplash",
    year: 2014,
    genre: ["Drama", "Music"],
    rating: 8.5,
    duration: 106,
    poster: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800",
    description: "Un batteur ambitieux face à un professeur impitoyable.",
    director: "Damien Chazelle",
    cast: ["Miles Teller", "J.K. Simmons"],
    trailerUrl: "https://www.youtube.com/embed/zIP_gtjDtfE",
  },
  {
    id: 6,
    title: "The Godfather",
    year: 1972,
    genre: ["Crime", "Drama"],
    rating: 9.2,
    duration: 175,
    poster: "https://images.unsplash.com/photo-1520697222860-7b52e6532a2f?q=80&w=800",
    description: "La saga de la famille Corleone au sommet de la mafia.",
    director: "Francis Ford Coppola",
    cast: ["Marlon Brando", "Al Pacino"],
    trailerUrl: "https://www.youtube.com/embed/sY1S34973zA",
  },
  {
    id: 7,
    title: "Pulp Fiction",
    year: 1994,
    genre: ["Crime", "Drama"],
    rating: 8.9,
    duration: 154,
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800",
    description: "Histoires croisées à Los Angeles, dialogues cultes.",
    director: "Quentin Tarantino",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
    trailerUrl: "https://www.youtube.com/embed/5ZAhzsi1ybM",
  },
  {
    id: 8,
    title: "Fight Club",
    year: 1999,
    genre: ["Drama"],
    rating: 8.8,
    duration: 139,
    poster: "https://images.unsplash.com/photo-1532634896-26909d0d4b6a?q=80&w=800",
    description: "Un club clandestin devient un mouvement anarchiste.",
    director: "David Fincher",
    cast: ["Edward Norton", "Brad Pitt"],
    trailerUrl: "https://www.youtube.com/embed/qtRKdVHc-cE",
  },
  {
    id: 9,
    title: "Spirited Away",
    year: 2001,
    genre: ["Animation", "Fantasy"],
    rating: 8.6,
    duration: 125,
    poster: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=800",
    description: "Une fillette se perd dans un monde d’esprits.",
    director: "Hayao Miyazaki",
    cast: ["Rumi Hiiragi", "Miyu Irino"],
    trailerUrl: "https://www.youtube.com/embed/ByXuk9QqQkk",
  },
  {
    id: 10,
    title: "The Matrix",
    year: 1999,
    genre: ["Sci-Fi", "Action"],
    rating: 8.7,
    duration: 136,
    poster: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=800",
    description: "Un hacker découvre la vérité sur la réalité simulée.",
    director: "Lana & Lilly Wachowski",
    cast: ["Keanu Reeves", "Carrie-Anne Moss", "Laurence Fishburne"],
    trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8",
  },
  {
    id: 11,
    title: "Gladiator",
    year: 2000,
    genre: ["Action", "Drama"],
    rating: 8.5,
    duration: 155,
    poster: "https://images.unsplash.com/photo-1520975628312-4f1d6a58a34c?q=80&w=800",
    description: "Un général devenu esclave cherche vengeance à Rome.",
    director: "Ridley Scott",
    cast: ["Russell Crowe", "Joaquin Phoenix"],
    trailerUrl: "https://www.youtube.com/embed/uvbavW31adA",
  },
  {
    id: 12,
    title: "La La Land",
    year: 2016,
    genre: ["Romance", "Music"],
    rating: 8.0,
    duration: 128,
    poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800",
    description: "Amour et rêves à Los Angeles entre une actrice et un musicien.",
    director: "Damien Chazelle",
    cast: ["Emma Stone", "Ryan Gosling"],
    trailerUrl: "https://www.youtube.com/embed/0pdqf4P9MB8",
  },
  {
    id: 13,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: ["Drama"],
    rating: 9.3,
    duration: 142,
    poster: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=800",
    description: "Deux prisonniers tissent une amitié et espèrent la liberté.",
    director: "Frank Darabont",
    cast: ["Tim Robbins", "Morgan Freeman"],
    trailerUrl: "https://www.youtube.com/embed/NmzuHjWmXOc",
  },
  {
    id: 14,
    title: "Mad Max: Fury Road",
    year: 2015,
    genre: ["Action", "Adventure"],
    rating: 8.1,
    duration: 120,
    poster: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?q=80&w=800",
    description: "Course-poursuite post-apocalyptique à grande vitesse.",
    director: "George Miller",
    cast: ["Tom Hardy", "Charlize Theron"],
    trailerUrl: "https://www.youtube.com/embed/hEJnMQG9ev8",
  },
  {
    id: 15,
    title: "Coco",
    year: 2017,
    genre: ["Animation", "Family"],
    rating: 8.4,
    duration: 105,
    poster: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800",
    description: "Un garçon explore le monde des ancêtres grâce à la musique.",
    director: "Lee Unkrich",
    cast: ["Anthony Gonzalez", "Gael García Bernal"],
    trailerUrl: "https://www.youtube.com/embed/xlnPHQ3TLX8",
  },
];

export default function MovieList() {
  const [title, setTitle] = useState("");
  const [rate, setRate] = useState(0);
  const [filteredMovies, setFilteredMovies] = useState(MOVIES); // 🔹 liste filtrée affichée
function handleAddMovie(newMovie) {
  setFilteredMovies([...filteredMovies, newMovie]);
}
  return (
    <div className="container py-4">
      <Filter
        movies={MOVIES}
        title={title}
        setTitle={setTitle}
        rate={rate}
        setRate={setRate}
        setFilteredMovies={setFilteredMovies}
      />
         <AddMovie onAddMovie={handleAddMovie} />

      <h2 className="my-3">🎬 Liste des Films</h2>

      <div className="row g-4">
        {filteredMovies.length === 0 ? (
          <p className="text-muted text-center mt-3">
            Aucun film trouvé 🎞️
          </p>
        ) : (
          filteredMovies.map((m) => (
            <div className="col-md-4" key={m.id}>
              <MovieCard movie={m} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}