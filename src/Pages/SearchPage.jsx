import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getMovies, getTvShows } from "../services/mainServices";
import Loading from "../Components/Loading";
import MediaCard from "../Components/MediaCard";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function SearchPage() {
  const q = useQuery();
  const navigate = useNavigate();
  const term = (q.get("q") || "").trim();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all"); // all | movie | tv

  useEffect(() => {
    let cancelled = false;
    async function fetchAll() {
      if (!term) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const [movies, tvs] = await Promise.all([
          getMovies({ query: term, page: 1 }),
          getTvShows({ query: term, page: 1 }),
        ]);
        const lc = term.toLowerCase();
        const moviesNorm = (movies?.results || []).map((m) => ({
          ...m,
          media_type: "movie",
          title: m.title || m.name || "",
        }));
        const tvsNorm = (tvs?.results || []).map((t) => ({
          ...t,
          media_type: "tv",
          title: t.name || t.title || "",
        }));
        // Client-side filter to ensure only matching items appear
        const filtered = [...moviesNorm, ...tvsNorm].filter((it) =>
          it.title.toLowerCase().includes(lc)
        );
        if (!cancelled) setResults(filtered);
        // } catch (e) {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [term]);

  return (
    <div className="w-full bg-black px-4 py-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-pink-500 mb-4 text-center">
          Search Results
        </h2>
        <div className="flex items-center justify-center gap-2 mb-8">
          <button
            className={`px-3 py-1 rounded-full text-sm ${
              activeFilter === "all"
                ? "bg-pink-500 text-white"
                : "bg-gray-800 text-gray-200"
            }`}
            onClick={() => setActiveFilter("all")}
          >
            All
          </button>
          <button
            className={`px-3 py-1 rounded-full text-sm ${
              activeFilter === "movie"
                ? "bg-pink-500 text-white"
                : "bg-gray-800 text-gray-200"
            }`}
            onClick={() => setActiveFilter("movie")}
          >
            Movies
          </button>
          <button
            className={`px-3 py-1 rounded-full text-sm ${
              activeFilter === "tv"
                ? "bg-pink-500 text-white"
                : "bg-gray-800 text-gray-200"
            }`}
            onClick={() => setActiveFilter("tv")}
          >
            TV Shows
          </button>
        </div>
      </div>
      {!term && <p className="text-white text-center">Type to search…</p>}
      {loading && <Loading fullScreen />}
      {!loading && term && results.length === 0 && (
        <p className="text-white text-center">No results for "{term}"</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {results
          .filter((it) =>
            activeFilter === "all" ? true : it.media_type === activeFilter
          )
          .map((item) => (
            <MediaCard
              key={`${item.media_type}-${item.id}`}
              id={item.id}
              title={item.title}
              posterPath={item.poster_path}
              mediaType={item.media_type}
              layout="grid"
            />
          ))}
      </div>
    </div>
  );
}
