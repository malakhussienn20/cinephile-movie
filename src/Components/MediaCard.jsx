import React from "react";
import { useNavigate } from "react-router-dom";

export default function MediaCard({
  id,
  title,
  posterPath,
  mediaType, // "movie" | "tv" | undefined
  onAdd, // optional handler (e) => void
  onRemove, // optional handler (e) => void
  layout = "grid", // "grid" (h-80) | "carousel" (h-60)
  truncateAt = 20, // for carousel small cards
}) {
  const navigate = useNavigate();

  const goToDetails = () => {
    if (mediaType === "movie" || mediaType === undefined) {
      navigate(`/movie/${id}`);
    } else if (mediaType === "tv") {
      navigate(`/show/${id}`);
    }
  };

  const imageUrl = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const containerBase =
    "bg-[#2a1a22] rounded-xl overflow-hidden shadow-lg hover:shadow-pink-500/50 transition-shadow duration-300 group cursor-pointer";

  const imageClass =
    layout === "carousel"
      ? "w-full h-60 object-cover"
      : "w-full h-80 object-cover";

  const titleContent =
    layout === "carousel" &&
    typeof title === "string" &&
    title.length > truncateAt
      ? `${title.slice(0, truncateAt)}...`
      : title;

  return (
    <div className={containerBase} onClick={goToDetails} title={title}>
      <div className="relative">
        <img src={imageUrl} alt={title} className={imageClass} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
      </div>

      <div className={layout === "carousel" ? "p-2" : "p-4"}>
        <div
          className={
            layout === "carousel"
              ? "text-white text-sm font-semibold text-left truncate group-hover:text-pink-400 transition-colors"
              : "text-lg font-bold text-white truncate group-hover:text-pink-400 transition-colors text-left"
          }
        >
          {titleContent}
        </div>

        {(onAdd || onRemove) && (
          <div className="mt-2 flex items-center">
            {onAdd && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAdd(e);
                }}
                aria-label={`Add ${title} to watchlist`}
                className="w-8 h-8 rounded-full bg-pink-500 text-white text-base shadow-md ring-2 ring-pink-300 hover:scale-110 hover:bg-pink-600 transition duration-200"
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            )}
            {onRemove && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(e);
                }}
                aria-label={`Remove ${title} from watchlist`}
                className="w-10 h-10 rounded-full bg-pink-500 text-white text-lg shadow-md ring-2 ring-pink-300 hover:scale-110 hover:bg-pink-600 transition duration-200"
              >
                <i className="fa-solid fa-x"></i>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
