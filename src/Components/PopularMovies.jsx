import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getMovies } from "../services/mainServices";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useWatchlist } from "../Contexts/ListContext";
import MediaCard from "../Components/MediaCard";

export default function PopularMovies() {
  const [movieList, setMovieList] = useState([]);
  const navigate = useNavigate();
  const movieRef = useRef(null);
  const { addToWatchlist } = useWatchlist();

  // Fetch Movies
  useEffect(() => {
    async function fetchMovies() {
      const data = await getMovies();
      setMovieList(data.results || []);
    }
    fetchMovies();
  }, []);

  // Scroll functions
  const scroll = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  // Auto Scroll every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      scroll(movieRef, "right");
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-12 relative">
      <h2
        onClick={() => navigate("/movie")}
        className="text-3xl font-bold text-white mb-6 cursor-pointer hover:text-pink-500 transition"
      >
        Popular Movies
      </h2>

      {/* Buttons */}
      <button
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full z-10"
        onClick={() => scroll(movieRef, "left")}
      >
        <FaChevronLeft size={20} />
      </button>
      <button
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full z-10"
        onClick={() => scroll(movieRef, "right")}
      >
        <FaChevronRight size={20} />
      </button>

      <div
        ref={movieRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {movieList.map((movie) => (
          <div key={movie.id} className="min-w-[180px]">
            <MediaCard
              id={movie.id}
              title={movie.title}
              posterPath={movie.poster_path}
              mediaType="movie"
              layout="carousel"
              truncateAt={20}
              onAdd={() =>
                addToWatchlist({
                  id: movie.id,
                  title: movie.title,
                  poster_path: movie.poster_path,
                  media_type: "movie",
                })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
