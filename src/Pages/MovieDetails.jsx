import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails, getMovieCredits } from "../services/mainServices";
import Loading from "../Components/Loading";

import defaultImg from "../assets/default-img.jpg";
import { useWatchlist } from "../Contexts/ListContext";

export default function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const { addToWatchlist } = useWatchlist();

  useEffect(() => {
    async function fetchData() {
      try {
        const details = await getMovieDetails(id);
        const credits = await getMovieCredits(id);
        setMovie(details);
        setCast(credits.cast || []); // ✅ خليها cast بس
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    }
    fetchData();
  }, [id]);

  if (!movie) return <Loading fullScreen />;

  return (
    <div className="bg-[#121212] min-h-screen text-white font-['Be_Vietnam_Pro','Noto_Sans',sans-serif]">
      <div className="relative">
        <img
          src={
            movie.backdrop_path
              ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
              : defaultImg
          }
          alt="Backdrop"
          className="w-full h-[400px] object-cover rounded-xl"
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-lg"></div>
      </div>

      {/* Movie Info */}
      <div className="relative -mt-40 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 z-10 p-8 max-w-6xl mx-auto">
        <div className="h-[450px] w-[300px] rounded-xl overflow-hidden shadow-lg shadow-pink-500/30">
          <img
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : defaultImg
            }
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-5xl font-bold">{movie.title}</h1>
            <div className="flex gap-3 text-zinc-400 mt-4">
              <span>{movie.release_date?.split("-")[0]}</span>
              <span>|</span>
              <span>{movie.genres?.map((g) => g.name).join(", ")}</span>
              <span>|</span>
              <span>
                {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
              </span>
            </div>
            <p className="mt-6 text-zinc-300 max-w-2xl">{movie.overview}</p>
            <div className="mt-6">
              <button
                onClick={() =>
                  addToWatchlist({
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    media_type: "movie",
                  })
                }
                className="px-4 py-2 rounded-full bg-pink-600 hover:bg-pink-700 text-white shadow"
              >
                <i className="fa-solid fa-plus"></i> Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cast */}
      <section className="mt-12 px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Cast</h2>
        <div
          className="
      grid 
      grid-cols-1 
      sm:grid-cols-2 
      md:grid-cols-3 
      lg:grid-cols-4 
      xl:grid-cols-5 
      gap-8
    "
        >
          {cast.slice(0, 10).map((actor) => (
            <div
              key={actor.id}
              className="flex flex-col items-center text-center"
            >
              <div className="h-32 w-32 rounded-full overflow-hidden border-2 border-pink-500 shadow-lg shadow-pink-500/30">
                <img
                  src={
                    actor.profile_path
                      ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                      : defaultImg
                  }
                  alt={actor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-white mt-2">{actor.name}</p>
              <p className="text-sm text-zinc-400">{actor.character}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
