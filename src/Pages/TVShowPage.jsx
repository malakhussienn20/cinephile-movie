import React, { useEffect, useState } from "react";
import { getTvShows } from "../services/mainServices";
import Loading from "../Components/Loading";
import MediaCard from "../Components/MediaCard";
import NotFoundPage from "./NotFoundPage";
import { useWatchlist } from "../Contexts/ListContext";

export default function TvShowList() {
  const [tvShowList, setTvShowList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const { addToWatchlist } = useWatchlist();

  useEffect(() => {
    fetchTvShows(currentPage);
  }, [currentPage]);

  async function fetchTvShows(page) {
    if (page === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const data = await getTvShows({ page });
      setTvShowList((prev) => {
        const combined = [...prev, ...(data.results || [])];
        const seenIds = new Set();
        const unique = [];
        for (const item of combined) {
          if (!seenIds.has(item.id)) {
            seenIds.add(item.id);
            unique.push(item);
          }
        }
        return unique;
      });
      setTotalPages(data.total_pages);
    } catch (error) {
      console.error("Error fetching TV shows:", error);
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

  if (loading && tvShowList.length === 0) return <Loading fullScreen />;

  return (
    <div className="w-full bg-black px-4 py-8">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        Popular TV Shows
      </h2>

      {tvShowList.length === 0 ? (
        <div className="flex justify-center items-center h-40 text-white">
          <NotFoundPage />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {tvShowList.map((show) => (
            <MediaCard
              key={show.id}
              id={show.id}
              title={show.name}
              posterPath={show.poster_path}
              mediaType="tv"
              onAdd={() =>
                addToWatchlist({
                  id: show.id,
                  title: show.name,
                  poster_path: show.poster_path,
                  media_type: "tv",
                })
              }
              layout="grid"
            />
          ))}
        </div>
      )}

      {/* Load More Button */}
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
