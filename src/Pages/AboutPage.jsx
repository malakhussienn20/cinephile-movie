import React from "react";

export default function AboutPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold text-pink-500 mb-6">
          About Cinephile
        </h1>
        <p className="text-gray-300 leading-7 mb-8">
          CineBuddies is your modern hub for discovering trending movies and TV
          shows, building personalized watchlists, and exploring cast details —
          all in a clean, fast interface.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#181818] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-bold text-white mb-2">Discover</h2>
            <p className="text-gray-400">
              Browse popular titles and deep-dive into details and casts.
            </p>
          </div>
          <div className="bg-[#181818] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-bold text-white mb-2">Watchlist</h2>
            <p className="text-gray-400">
              Save movies and shows to your list and manage them easily.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
