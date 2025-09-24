import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTvDetails, getTvCredits } from "../services/mainServices";
import Loading from "../Components/Loading";
import defaultImg from "../assets/default-img.jpg";
import { useWatchlist } from "../Contexts/ListContext";

export default function TvDetails() {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToWatchlist } = useWatchlist();

  useEffect(() => {
    async function fetchData() {
      try {
        const details = await getTvDetails(id);
        setShow(details);
        const credits = await getTvCredits(id);
        setCast(credits);
      } catch (error) {
        console.error("Error fetching TV show details:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <Loading fullScreen />;

  if (!show) {
    return <p className="text-white text-center py-20">TV Show not found 😢</p>;
  }

  return (
    <div className="bg-[#121212] min-h-screen text-white font-['Be_Vietnam_Pro','Noto_Sans',sans-serif]">
      {/* ✅ Backdrop */}
      <div className="relative">
        <img
          src={
            show.backdrop_path
              ? `https://image.tmdb.org/t/p/original${show.backdrop_path}`
              : defaultImg
          }
          alt="Backdrop"
          className="w-full h-[400px] object-cover rounded-xl"
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-lg"></div>
      </div>

      {/* ✅ Show Info */}
      <div className="relative -mt-40 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 z-10 p-8 max-w-6xl mx-auto">
        <div className="h-[450px] w-[300px] rounded-xl overflow-hidden shadow-lg shadow-pink-500/30">
          <img
            src={
              show.poster_path
                ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
                : defaultImg
            }
            alt={show.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-5xl font-bold">{show.name}</h1>
            <div className="flex gap-3 text-zinc-400 mt-4 flex-wrap">
              <span>{show.first_air_date?.split("-")[0] || "N/A"}</span>
              <span>|</span>
              <span>
                {show.genres?.map((g) => g.name).join(", ") || "No genres"}
              </span>
              <span>|</span>
              <span>{show.number_of_seasons} Seasons</span>
            </div>
            <p className="mt-6 text-zinc-300 max-w-2xl">
              {show.overview || "No overview available."}
            </p>
            <div className="mt-6">
              <button
                onClick={() =>
                  addToWatchlist({
                    id: show.id,
                    title: show.name,
                    poster_path: show.poster_path,
                    media_type: "tv",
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

      {/* ✅ Cast */}
      <section className="mt-12 px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Cast</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {cast.slice(0, 10).map((actor) => (
            <div
              key={actor.cast_id || actor.id}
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
