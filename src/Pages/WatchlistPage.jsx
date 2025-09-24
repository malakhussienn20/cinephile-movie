import React from "react";
import { useWatchlist } from "../Contexts/ListContext";
import MediaCard from "../Components/MediaCard";

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div className="w-full bg-black px-4 py-8 min-h-screen">
      <h2 className="text-3xl font-bold text-pink-500 mb-6 text-center">
        My Watchlist
      </h2>

      {watchlist.length === 0 ? (
        <p className="text-white text-center">Your watchlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {watchlist.map((movie) => (
            <MediaCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterPath={movie.poster_path}
              mediaType="movie"
              onRemove={() => removeFromWatchlist(movie.id)}
              layout="grid"
            />
          ))}
        </div>
      )}
    </div>
  );
}
