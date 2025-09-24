import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getTvShows } from "../services/mainServices";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useWatchlist } from "../Contexts/ListContext";
import MediaCard from "../Components/MediaCard";

export default function PopularTVShows() {
  const [tvList, setTvList] = useState([]);
  const navigate = useNavigate();
  const tvRef = useRef(null);
  const { addToWatchlist } = useWatchlist();

  // Fetch TV Shows
  useEffect(() => {
    async function fetchTV() {
      const data = await getTvShows();
      setTvList(data.results || []);
    }
    fetchTV();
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
      scroll(tvRef, "right");
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-12 relative">
      <h2
        onClick={() => navigate("/show")}
        className="text-3xl font-bold text-white mb-6 cursor-pointer hover:text-pink-500 transition"
      >
        Popular TV Shows
      </h2>

      {/* Buttons */}
      <button
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full z-10"
        onClick={() => scroll(tvRef, "left")}
      >
        <FaChevronLeft size={20} />
      </button>
      <button
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full z-10"
        onClick={() => scroll(tvRef, "right")}
      >
        <FaChevronRight size={20} />
      </button>

      <div
        ref={tvRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {tvList.map((show) => (
          <div key={show.id} className="min-w-[180px]">
            <MediaCard
              id={show.id}
              title={show.name}
              posterPath={show.poster_path}
              mediaType="tv"
              layout="carousel"
              truncateAt={20}
              onAdd={() =>
                addToWatchlist({
                  id: show.id,
                  title: show.name,
                  poster_path: show.poster_path,
                  media_type: "tv",
                })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
