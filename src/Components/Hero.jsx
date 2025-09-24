import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMovies } from "../services/mainServices";

export default function Hero() {
    const [heroMovie, setHeroMovie] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchHero() {
            const data = await getMovies();
            if (data.results?.length) {
            
                const randomIndex = Math.floor(Math.random() * data.results.length);
                setHeroMovie(data.results[randomIndex]);
            }
        }
        fetchHero();
    }, []);

    if (!heroMovie) return null;

    return (
        <div
            className="relative h-[80vh] w-full bg-cover bg-center flex items-center"
            style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})`,
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10 px-8 md:px-16 max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                    {heroMovie.title}
                </h1>
                <p className="text-white/80 text-lg mb-6 line-clamp-3">
                    {heroMovie.overview}
                </p>
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate(`/movie/${heroMovie.id}`)}
                        className="bg-white text-black px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                        Details
                    </button>
                    <button className="bg-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-pink-700 transition">
                        Play 
                    </button>
                </div>
            </div>
        </div>
    );
}
