import React, { useEffect, useState } from "react";
import { getMovies } from "../services/mainServices";
import Loading from "../Components/Loading";
import MediaCard from "../Components/MediaCard";
import { useWatchlist } from "../Contexts/ListContext";

export default function MovieList() {
  const [movieList, setMovieList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const { addToWatchlist } = useWatchlist();

  useEffect(() => {
    fetchMovies(currentPage);
  }, [currentPage]);

  async function fetchMovies(page) {
    if (page === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const data = await getMovies({ page });
      setMovieList((prev) => [...prev, ...data.results]);
      setTotalPages(data.total_pages);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  if (loading && movieList.length === 0) return <Loading fullScreen />;

  return (
    <div className="w-full bg-black px-4 py-8">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        Popular Movies
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {movieList.map((movie) => (
          <MediaCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            posterPath={movie.poster_path}
            mediaType="movie"
            onAdd={() => addToWatchlist(movie)}
            layout="grid"
          />
        ))}
      </div>

      {currentPage < totalPages && (
        <div className="text-center mt-8">
          <button
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center mx-auto"
          >
            {loadingMore ? <Loading /> : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
